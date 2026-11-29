/**
 * Batu Sürücü Kursu — Bun üretim sunucusu
 * - dist/ statik dosyalarını temiz URL + SPA fallback ile sunar
 * - /api/basvuru: ön kayıt & iletişim formları → GCS (eycodex/batu-surucu-kursu/data/basvurular.json)
 * - /api/admin/*: şifre korumalı yönetim paneli API'si
 * Sunucu stateless'tır; hiçbir veri diske yazılmaz.
 */
import { Storage, type File } from "@google-cloud/storage";
import { createHmac, timingSafeEqual, randomUUID } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join, normalize } from "node:path";

const PORT = Number(process.env.PORT ?? 3000);
const DIST = join(import.meta.dir, "..", "dist");
const BUCKET = process.env.GCS_BUCKET ?? "eycodex";
const DATA_PATH = process.env.GCS_DATA_PATH ?? "batu-surucu-kursu/data/basvurular.json";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "";
const ADMIN_SECRET = process.env.ADMIN_SECRET ?? (ADMIN_PASSWORD ? `batu:${ADMIN_PASSWORD}` : randomUUID());
const LOCAL_KEY = "C:/Users/EyCodex/.gemini/config/gcp-key.json";

// ───────────────────────── Depolama ─────────────────────────
export interface Basvuru {
  id: string;
  tarih: string;
  tur: "on-kayit" | "iletisim";
  adSoyad: string;
  telefon: string;
  sinif?: string;
  zaman?: string;
  mesaj?: string;
  kaynak?: string;
  durum: "yeni" | "arandi" | "kayit-oldu" | "iptal";
}

function loadCredentials(): Record<string, string> | null {
  const raw = process.env.GCP_SERVICE_ACCOUNT;
  if (raw) {
    try {
      return JSON.parse(raw.trim().startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8"));
    } catch {
      console.error("⚠️  GCP_SERVICE_ACCOUNT çözümlenemedi");
    }
  }
  const path = process.env.GOOGLE_APPLICATION_CREDENTIALS ?? (existsSync(LOCAL_KEY) ? LOCAL_KEY : "");
  if (path && existsSync(path)) return JSON.parse(readFileSync(path, "utf8"));
  return null;
}

const creds = loadCredentials();
let file: File | null = null;
if (creds) {
  const storage = new Storage({
    projectId: creds.project_id,
    credentials: { client_email: creds.client_email, private_key: creds.private_key },
  });
  file = storage.bucket(BUCKET).file(DATA_PATH);
  console.log(`☁️  Veri deposu: gs://${BUCKET}/${DATA_PATH}`);
} else {
  console.warn("⚠️  GCS kimlik bilgisi yok — başvurular yalnızca bellekte tutulur (geliştirme modu).");
}

let memory: Basvuru[] = [];

async function readAll(): Promise<{ list: Basvuru[]; generation: number }> {
  if (!file) return { list: memory, generation: 0 };
  try {
    const [buf] = await file.download();
    const [meta] = await file.getMetadata();
    return { list: JSON.parse(buf.toString("utf8")), generation: Number(meta.generation) };
  } catch (e: unknown) {
    if ((e as { code?: number }).code === 404) return { list: [], generation: 0 };
    throw e;
  }
}

/** Eşzamanlı yazımlara karşı generation önkoşullu güncelleme (optimistic locking) */
async function mutate(fn: (list: Basvuru[]) => Basvuru[]): Promise<Basvuru[]> {
  if (!file) {
    memory = fn(memory);
    return memory;
  }
  for (let attempt = 0; attempt < 5; attempt++) {
    const { list, generation } = await readAll();
    const next = fn(list);
    try {
      await file.save(JSON.stringify(next, null, 2), {
        contentType: "application/json; charset=utf-8",
        resumable: false,
        preconditionOpts: { ifGenerationMatch: generation },
        metadata: { cacheControl: "no-store" },
      });
      return next;
    } catch (e: unknown) {
      if ((e as { code?: number }).code === 412) continue;
      throw e;
    }
  }
  throw new Error("Eşzamanlı yazım çakışması");
}

// ───────────────────────── Yardımcılar ─────────────────────────
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

const clean = (v: unknown, max: number) =>
  String(v ?? "")
    .replace(/[\u0000-\u001f\u007f<>]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

const hits = new Map<string, number[]>();
function rateLimited(ip: string, limit = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > limit;
}

function sign(payload: string) {
  return createHmac("sha256", ADMIN_SECRET).update(payload).digest("base64url");
}
function makeToken() {
  const exp = String(Date.now() + 12 * 60 * 60_000);
  return `${exp}.${sign(exp)}`;
}
function verifyToken(req: Request) {
  const t = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  const [exp, sig] = t.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig);
  const b = Buffer.from(sign(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}
function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
};

// ───────────────────────── API ─────────────────────────
async function api(req: Request, url: URL, ip: string): Promise<Response> {
  const { pathname } = url;

  if (pathname === "/api/basvuru" && req.method === "POST") {
    if (rateLimited(ip)) return json({ ok: false, hata: "Çok fazla deneme. Lütfen biraz sonra tekrar deneyin." }, 429);
    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return json({ ok: false, hata: "Geçersiz istek" }, 400);
    }
    if (body.website) return json({ ok: true }); // bot tuzağı
    const adSoyad = clean(body.adSoyad, 80);
    const telefon = clean(body.telefon, 20).replace(/[^\d+]/g, "");
    if (adSoyad.length < 3 || !/^(\+?90|0)?5\d{9}$/.test(telefon)) return json({ ok: false, hata: "Ad veya telefon geçersiz" }, 422);
    if (body.kvkk !== "onaylandi") return json({ ok: false, hata: "KVKK onayı gerekli" }, 422);
    const kayit: Basvuru = {
      id: randomUUID(),
      tarih: new Date().toISOString(),
      tur: body.tur === "iletisim" ? "iletisim" : "on-kayit",
      adSoyad,
      telefon,
      sinif: clean(body.sinif, 60) || undefined,
      zaman: clean(body.zaman, 30) || undefined,
      mesaj: clean(body.mesaj, 1000) || undefined,
      kaynak: clean(body.kaynak, 60) || undefined,
      durum: "yeni",
    };
    await mutate((list) => [kayit, ...list].slice(0, 5000));
    return json({ ok: true, id: kayit.id }, 201);
  }

  if (pathname === "/api/admin/login" && req.method === "POST") {
    if (!ADMIN_PASSWORD) return json({ ok: false, hata: "Yönetim paneli için ADMIN_PASSWORD tanımlanmamış" }, 503);
    if (rateLimited(`login:${ip}`, 8, 15 * 60_000)) return json({ ok: false, hata: "Çok fazla deneme" }, 429);
    const { sifre } = (await req.json().catch(() => ({}))) as { sifre?: string };
    if (!sifre || !safeEqual(sifre, ADMIN_PASSWORD)) return json({ ok: false, hata: "Şifre hatalı" }, 401);
    return json({ ok: true, token: makeToken() });
  }

  if (pathname.startsWith("/api/admin/")) {
    if (!verifyToken(req)) return json({ ok: false, hata: "Yetkisiz" }, 401);

    if (pathname === "/api/admin/basvurular" && req.method === "GET") {
      const { list } = await readAll();
      return json({ ok: true, list, depolama: file ? "gcs" : "bellek" });
    }
    const m = pathname.match(/^\/api\/admin\/basvurular\/([\w-]+)$/);
    if (m && req.method === "PATCH") {
      const { durum } = (await req.json().catch(() => ({}))) as { durum?: Basvuru["durum"] };
      if (!durum || !["yeni", "arandi", "kayit-oldu", "iptal"].includes(durum)) return json({ ok: false }, 422);
      await mutate((list) => list.map((b) => (b.id === m[1] ? { ...b, durum } : b)));
      return json({ ok: true });
    }
    if (m && req.method === "DELETE") {
      await mutate((list) => list.filter((b) => b.id !== m[1]));
      return json({ ok: true });
    }
  }

  return json({ ok: false, hata: "Bulunamadı" }, 404);
}

// ───────────────────────── Statik dosyalar ─────────────────────────
async function serveStatic(pathname: string): Promise<Response> {
  const rel = normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, "");
  const candidate = join(DIST, rel);
  if (candidate.startsWith(DIST) && !pathname.endsWith("/")) {
    const f = Bun.file(candidate);
    if (await f.exists()) {
      const headers: Record<string, string> = { ...SECURITY_HEADERS };
      if (pathname.startsWith("/assets/")) headers["Cache-Control"] = "public, max-age=31536000, immutable";
      else if (/\/(sw\.js|registerSW\.js|manifest\.webmanifest)$/.test(pathname) || pathname.startsWith("/workbox-"))
        headers["Cache-Control"] = "no-cache";
      else headers["Cache-Control"] = "public, max-age=3600";
      if (pathname.endsWith(".webmanifest")) headers["Content-Type"] = "application/manifest+json";
      return new Response(f, { headers });
    }
  }
  // .html uzantılı istekleri temiz URL'ye yönlendir
  if (pathname.endsWith(".html") && pathname !== "/index.html") {
    return Response.redirect(pathname.replace(/(index)?\.html$/, ""), 301);
  }
  // Sondaki eğik çizgiyi kaldır
  if (pathname.length > 1 && pathname.endsWith("/")) return Response.redirect(pathname.slice(0, -1), 301);
  // SPA fallback (temiz URL'ler)
  return new Response(Bun.file(join(DIST, "index.html")), {
    headers: { ...SECURITY_HEADERS, "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" },
  });
}

const server = Bun.serve({
  port: PORT,
  hostname: "0.0.0.0",
  async fetch(req, srv) {
    const url = new URL(req.url);
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || srv.requestIP(req)?.address || "0";
    if (url.pathname === "/health") return json({ ok: true, depolama: file ? "gcs" : "bellek" });
    if (url.pathname.startsWith("/api/")) {
      try {
        return await api(req, url, ip);
      } catch (e) {
        console.error("API hatası:", e);
        return json({ ok: false, hata: "Sunucu hatası" }, 500);
      }
    }
    return serveStatic(url.pathname);
  },
});

console.log(`🚦 Batu Sürücü Kursu sunucusu: http://localhost:${server.port}`);
