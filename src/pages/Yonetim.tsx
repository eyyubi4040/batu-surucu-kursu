import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Download, Loader2, LogOut, MessageCircle, Phone, RefreshCw, Search, Trash2, Lock, Inbox, KeyRound } from "lucide-react";
import { Logo } from "../components/Layout";
import { Button, cx, spring, usePageMeta } from "../components/ui";

interface Basvuru {
  id: string;
  tarih: string;
  tur: "on-kayit" | "iletisim";
  adSoyad: string;
  telefon: string;
  sinif?: string;
  zaman?: string;
  mesaj?: string;
  durum: "yeni" | "arandi" | "kayit-oldu" | "iptal";
}

const DURUM: Record<Basvuru["durum"], { l: string; c: string }> = {
  yeni: { l: "Yeni", c: "bg-amber-brand/15 text-amber-brand" },
  arandi: { l: "Arandı", c: "bg-sky-500/15 text-sky-300" },
  "kayit-oldu": { l: "Kayıt oldu", c: "bg-signal-green/15 text-signal-green" },
  iptal: { l: "İptal", c: "bg-white/10 text-white/50" },
};

const TOKEN_KEY = "batu:admin";

export default function Yonetim() {
  usePageMeta("Yönetim Paneli");
  useEffect(() => {
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex, nofollow";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY) ?? "");
  const [list, setList] = useState<Basvuru[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"hepsi" | Basvuru["durum"]>("hepsi");
  const [storage, setStorage] = useState("");

  const call = useCallback(
    async (path: string, init?: RequestInit) => {
      const res = await fetch(path, { ...init, headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, ...init?.headers } });
      if (res.status === 401) {
        sessionStorage.removeItem(TOKEN_KEY);
        setToken("");
        throw new Error("Oturum süresi doldu");
      }
      return res.json();
    },
    [token],
  );

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setErr("");
    try {
      const d = await call("/api/admin/basvurular");
      setList(d.list ?? []);
      setStorage(d.depolama);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [call, token]);

  useEffect(() => {
    load();
  }, [load]);

  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    const sifre = String(new FormData(e.currentTarget).get("sifre") ?? "");
    try {
      const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sifre }) });
      const d = await res.json();
      if (!d.ok) throw new Error(d.hata ?? "Giriş başarısız");
      sessionStorage.setItem(TOKEN_KEY, d.token);
      setToken(d.token);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function setDurum(id: string, durum: Basvuru["durum"]) {
    setList((l) => l.map((b) => (b.id === id ? { ...b, durum } : b)));
    await call(`/api/admin/basvurular/${id}`, { method: "PATCH", body: JSON.stringify({ durum }) }).catch(load);
  }
  async function remove(id: string) {
    if (!confirm("Bu kayıt kalıcı olarak silinsin mi?")) return;
    setList((l) => l.filter((b) => b.id !== id));
    await call(`/api/admin/basvurular/${id}`, { method: "DELETE" }).catch(load);
  }

  const filtered = useMemo(() => {
    const s = q.toLocaleLowerCase("tr");
    return list.filter(
      (b) =>
        (filter === "hepsi" || b.durum === filter) &&
        (!s || `${b.adSoyad} ${b.telefon} ${b.sinif ?? ""} ${b.mesaj ?? ""}`.toLocaleLowerCase("tr").includes(s)),
    );
  }, [list, q, filter]);

  function exportCsv() {
    const rows = [["Tarih", "Tür", "Ad Soyad", "Telefon", "Sınıf", "Zaman", "Mesaj", "Durum"]];
    filtered.forEach((b) => rows.push([new Date(b.tarih).toLocaleString("tr-TR"), b.tur, b.adSoyad, b.telefon, b.sinif ?? "", b.zaman ?? "", b.mesaj ?? "", DURUM[b.durum].l]));
    const csv = "\ufeff" + rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(";")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = `batu-basvurular-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  if (!token) {
    return (
      <div className="grid min-h-[100svh] place-items-center px-4">
        <form onSubmit={login} className="surface flex w-full max-w-sm flex-col gap-5 p-8">
          <Link to="/" className="self-center"><Logo className="h-16" /></Link>
          <h1 className="flex items-center justify-center gap-2 text-xl font-extrabold"><Lock className="size-5 text-brand-400" aria-hidden /> Yönetim Paneli</h1>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Şifre
            <input name="sifre" type="password" required autoComplete="current-password" className="field" autoFocus />
          </label>
          {err && <p role="alert" className="text-sm text-brand-300">{err}</p>}
          <Button type="submit" disabled={loading}>{loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null} Giriş Yap</Button>
        </form>
      </div>
    );
  }

  const counts = list.reduce<Record<string, number>>((acc, b) => ((acc[b.durum] = (acc[b.durum] ?? 0) + 1), acc), {});

  return (
    <div className="min-h-[100svh] pb-16">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink-900/85 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center gap-3">
          <Link to="/"><Logo className="h-10" /></Link>
          <span className="hidden text-sm font-bold text-white/60 sm:inline">Başvuru Yönetimi</span>
          <div className="flex-1" />
          <Button type="button" variant="ghost" onClick={load} aria-label="Yenile"><RefreshCw className={cx("size-4", loading && "animate-spin")} aria-hidden /></Button>
          <Button type="button" variant="secondary" onClick={exportCsv}><Download className="size-4" aria-hidden /> <span className="hidden sm:inline">CSV</span></Button>
          <Button type="button" variant="ghost" onClick={() => { sessionStorage.removeItem(TOKEN_KEY); setToken(""); }} aria-label="Çıkış"><LogOut className="size-4" aria-hidden /></Button>
        </div>
      </header>

      <main className="container-x flex flex-col gap-6 pt-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(Object.keys(DURUM) as Basvuru["durum"][]).map((d) => (
            <button key={d} type="button" onClick={() => setFilter(filter === d ? "hepsi" : d)} className={cx("surface flex flex-col items-start gap-1 p-4 text-left transition-colors", filter === d && "border-white/40")}>
              <span className={cx("rounded-full px-2 py-0.5 text-[11px] font-bold", DURUM[d].c)}>{DURUM[d].l}</span>
              <span className="text-3xl font-extrabold tabular-nums">{counts[d] ?? 0}</span>
            </button>
          ))}
        </div>

        {/* Kursiyer e-Sınav Aktivasyon Bilgisi */}
        <div className="surface rounded-2xl border border-amber-brand/30 bg-amber-brand/5 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div>
            <span className="font-bold text-amber-brand flex items-center gap-1.5 text-sm">
              <KeyRound className="size-4" /> Kursiyer e-Sınav Erişim Şifreleri
            </span>
            <p className="text-white/60 mt-0.5">
              Kayıtlı kursiyerlere verilecek aktivasyon kodları: <b className="text-white">BATU40</b>, <b className="text-white">BATU2026</b>, <b className="text-white">BATU2024</b> (Ayrıca kursiyerler sisteme kayıtlı telefon numaralarıyla da kilitleri açabilir).
            </p>
          </div>
          <span className="rounded-xl bg-amber-brand/20 text-amber-brand font-mono font-bold px-3 py-1.5 shrink-0">
            Aktif Kod: BATU40
          </span>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/40" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="İsim, telefon veya sınıf ara…" className="field pl-11" aria-label="Başvurularda ara" />
        </div>

        {storage === "bellek" && <p className="rounded-xl border border-amber-brand/30 bg-amber-brand/10 p-3 text-sm text-amber-brand">Uyarı: GCS bağlantısı yok, kayıtlar geçici bellekte tutuluyor.</p>}
        {err && <p role="alert" className="text-sm text-brand-300">{err}</p>}

        {filtered.length === 0 && !loading ? (
          <div className="surface flex flex-col items-center gap-3 p-12 text-center text-white/55">
            <Inbox className="size-10" aria-hidden />
            Henüz başvuru yok.
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            <AnimatePresence initial={false}>
              {filtered.map((b) => (
                <motion.li key={b.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -30 }} transition={spring} className="surface flex flex-col gap-4 p-5 lg:flex-row lg:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-bold">{b.adSoyad}</h2>
                      <span className={cx("rounded-full px-2 py-0.5 text-[11px] font-bold", DURUM[b.durum].c)}>{DURUM[b.durum].l}</span>
                      <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-white/60">{b.tur === "on-kayit" ? "Ön kayıt" : "İletişim"}</span>
                    </div>
                    <p className="mt-1 text-sm text-white/60">
                      {b.telefon}{b.sinif ? ` · ${b.sinif}` : ""}{b.zaman ? ` · ${b.zaman}` : ""} · {new Date(b.tarih).toLocaleString("tr-TR", { dateStyle: "medium", timeStyle: "short" })}
                    </p>
                    {b.mesaj && <p className="mt-2 rounded-xl bg-white/5 p-3 text-sm text-white/75">{b.mesaj}</p>}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a href={`tel:${b.telefon}`} className="grid size-11 place-items-center rounded-xl bg-white/5 hover:bg-white/10" aria-label={`${b.adSoyad} ara`}><Phone className="size-4" /></a>
                    <a href={`https://wa.me/${b.telefon.replace(/^\+?(90)?0?/, "90")}`} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-xl bg-white/5 hover:bg-white/10" aria-label="WhatsApp"><MessageCircle className="size-4" /></a>
                    <select value={b.durum} onChange={(e) => setDurum(b.id, e.target.value as Basvuru["durum"])} className="field h-11 w-auto" aria-label="Durum">
                      {(Object.keys(DURUM) as Basvuru["durum"][]).map((d) => <option key={d} value={d}>{DURUM[d].l}</option>)}
                    </select>
                    <button type="button" onClick={() => remove(b.id)} className="grid size-11 place-items-center rounded-xl text-white/50 hover:bg-brand-500/15 hover:text-brand-300" aria-label="Sil"><Trash2 className="size-4" /></button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </main>
    </div>
  );
}
