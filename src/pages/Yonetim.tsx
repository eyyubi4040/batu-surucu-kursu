import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Download,
  Inbox,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  Phone,
  RefreshCw,
  Save,
  Search,
  Trash2,
  Unlock,
  UserPlus,
  X,
} from "lucide-react";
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
  ozelSifre?: string;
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

  // Ortak aktivasyon kodu ayarları
  const [sharedCode, setSharedCode] = useState("");
  const [codeDraft, setCodeDraft] = useState("");
  const [savingCode, setSavingCode] = useState(false);
  const [codeSaved, setCodeSaved] = useState(false);

  // Yeni kursiyer ekleme formu
  const [showAdd, setShowAdd] = useState(false);
  const [adding, setAdding] = useState(false);
  const [addErr, setAddErr] = useState("");

  const call = useCallback(
    async (path: string, init?: RequestInit) => {
      const res = await fetch(path, {
        ...init,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, ...init?.headers },
      });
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
      const [d, s] = await Promise.all([call("/api/admin/basvurular"), call("/api/admin/ayarlar")]);
      setList(d.list ?? []);
      setStorage(d.depolama);
      if (s?.ayarlar) {
        setSharedCode(s.ayarlar.aktivasyonKodu ?? "");
        setCodeDraft(s.ayarlar.aktivasyonKodu ?? "");
      }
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
    (document.activeElement as HTMLElement | null)?.blur?.();
    setErr("");
    setLoading(true);
    const sifre = String(new FormData(e.currentTarget).get("sifre") ?? "");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sifre }),
      });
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

  async function saveSharedCode(e: FormEvent) {
    e.preventDefault();
    setSavingCode(true);
    setCodeSaved(false);
    try {
      const d = await call("/api/admin/ayarlar", {
        method: "PUT",
        body: JSON.stringify({ aktivasyonKodu: codeDraft.trim() }),
      });
      if (d?.ayarlar) {
        setSharedCode(d.ayarlar.aktivasyonKodu ?? "");
        setCodeDraft(d.ayarlar.aktivasyonKodu ?? "");
        setCodeSaved(true);
        setTimeout(() => setCodeSaved(false), 2500);
      }
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setSavingCode(false);
    }
  }

  async function addStudent(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setAddErr("");
    setAdding(true);
    const fd = new FormData(form);
    const payload = {
      adSoyad: String(fd.get("adSoyad") ?? ""),
      telefon: String(fd.get("telefon") ?? ""),
      sinif: String(fd.get("sinif") ?? ""),
      ozelSifre: String(fd.get("ozelSifre") ?? ""),
    };
    try {
      const d = await call("/api/admin/kursiyer", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      if (!d.ok) throw new Error(d.hata ?? "Kayıt eklenemedi");
      setList((prev) => [d.kayit, ...prev]);
      form.reset();
      setShowAdd(false);
    } catch (e) {
      setAddErr((e as Error).message);
    } finally {
      setAdding(false);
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
        (!s || `${b.adSoyad} ${b.telefon} ${b.sinif ?? ""} ${b.mesaj ?? ""} ${b.ozelSifre ?? ""}`.toLocaleLowerCase("tr").includes(s)),
    );
  }, [list, q, filter]);

  function exportExcel() {
    const esc = (v: string) =>
      v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const headers = ["Tarih", "Tür", "Ad Soyad", "Telefon", "Sınıf", "Özel Şifre", "Mesaj", "Durum"];
    const bodyRows = filtered
      .map((b) => {
        const cols = [
          new Date(b.tarih).toLocaleString("tr-TR"),
          b.tur === "on-kayit" ? "Ön kayıt" : "İletişim",
          b.adSoyad,
          b.telefon,
          b.sinif ?? "",
          b.ozelSifre ?? "",
          b.mesaj ?? "",
          DURUM[b.durum].l,
        ];
        return `<tr>${cols.map((c, idx) => `<td${idx === 3 ? ' style="mso-number-format:\'\\@\'"' : ""}>${esc(c)}</td>`).join("")}</tr>`;
      })
      .join("");
    const html = `\ufeff<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8" /><style>th{background:#1e293b;color:#fff;font-weight:bold;padding:6px 10px;border:1px solid #cbd5e1}td{padding:6px 10px;border:1px solid #cbd5e1}</style></head><body><table><thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${bodyRows}</tbody></table></body></html>`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8" }));
    a.download = `batu-kursiyerler-${new Date().toISOString().slice(0, 10)}.xls`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function buildWhatsappUrl(b: Basvuru) {
    const num = b.telefon.replace(/^\+?(90)?0?/, "90");
    if (b.durum === "kayit-oldu") {
      const origin = typeof window !== "undefined" ? window.location.origin : "https://batu.eycodex.com";
      const sifreNot = b.ozelSifre
        ? `kayıtlı telefon numaranızla veya özel şifrenizle (${b.ozelSifre})`
        : "kayıtlı telefon numaranızla";
      const msg = `Merhaba ${b.adSoyad}, Batu Sürücü Kursu e-sınav denemeleri ve 122 trafik levhası erişiminiz aktif edilmiştir. ${sifreNot} giriş yapabilirsiniz: ${origin}/sinav`;
      return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
    }
    return `https://wa.me/${num}`;
  }

  if (!token) {
    return (
      <div className="grid min-h-[100svh] place-items-center px-4">
        <form onSubmit={login} className="surface flex w-full max-w-sm flex-col gap-5 p-8">
          <Link to="/" className="self-center"><Logo className="h-16" /></Link>
          <h1 className="flex items-center justify-center gap-2 text-xl font-extrabold">
            <Lock className="size-5 text-brand-400" aria-hidden /> Yönetim Paneli
          </h1>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Şifre
            <input name="sifre" type="password" required autoComplete="current-password" className="field" />
          </label>
          {err && <p role="alert" className="text-sm text-brand-300">{err}</p>}
          <Button type="submit" disabled={loading}>
            {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null} Giriş Yap
          </Button>
        </form>
      </div>
    );
  }

  const counts = list.reduce<Record<string, number>>((acc, b) => ((acc[b.durum] = (acc[b.durum] ?? 0) + 1), acc), {});

  return (
    <div className="min-h-[100svh] pb-16">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink-900/85 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center gap-2.5 sm:gap-3">
          <Link to="/"><Logo className="h-10" /></Link>
          <span className="hidden text-sm font-bold text-white/60 sm:inline">Başvuru & Kursiyer Yönetimi</span>
          <div className="flex-1" />
          <Button type="button" size="sm" onClick={() => setShowAdd((v) => !v)}>
            <UserPlus className="size-4" aria-hidden /> <span className="hidden sm:inline">Kursiyer Ekle</span>
          </Button>
          <Button type="button" variant="ghost" onClick={load} aria-label="Yenile">
            <RefreshCw className={cx("size-4", loading && "animate-spin")} aria-hidden />
          </Button>
          <Button type="button" variant="secondary" onClick={exportExcel}>
            <Download className="size-4" aria-hidden /> <span className="hidden sm:inline">Excel İndir</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              sessionStorage.removeItem(TOKEN_KEY);
              setToken("");
            }}
            aria-label="Çıkış"
          >
            <LogOut className="size-4" aria-hidden />
          </Button>
        </div>
      </header>

      <main className="container-x flex flex-col gap-6 pt-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(Object.keys(DURUM) as Basvuru["durum"][]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setFilter(filter === d ? "hepsi" : d)}
              className={cx("surface flex flex-col items-start gap-1 p-4 text-left transition-colors cursor-pointer", filter === d && "border-white/40")}
            >
              <span className={cx("rounded-full px-2 py-0.5 text-[11px] font-bold", DURUM[d].c)}>{DURUM[d].l}</span>
              <span className="text-3xl font-extrabold tabular-nums">{counts[d] ?? 0}</span>
            </button>
          ))}
        </div>

        {/* Kursiyer e-Sınav & Levha Erişim Kontrolü */}
        <form
          onSubmit={saveSharedCode}
          className="surface flex flex-col justify-between gap-4 rounded-2xl border border-amber-brand/30 bg-amber-brand/[0.06] p-4 sm:flex-row sm:items-center"
        >
          <div className="text-xs sm:text-sm">
            <span className="flex items-center gap-1.5 font-bold text-amber-brand">
              <KeyRound className="size-4" /> Kursiyer Erişim Kuralı (Sunucu Doğrulamalı)
            </span>
            <p className="mt-1 text-white/65">
              Durumu <b className="text-signal-green">Kayıt oldu</b> yapılan kursiyerlerin telefon numaraları otomatik
              olarak 20 deneme ve 122 levhaya erişir. Ortak şifreyi aşağıdan değiştirebilir veya boş bırakıp yalnızca
              kayıtlı telefonlara özel yapabilirsiniz.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <input
              type="text"
              value={codeDraft}
              onChange={(e) => setCodeDraft(e.target.value)}
              placeholder="Ortak kod (boş = kapalı)"
              className="field h-10 w-44 text-sm font-mono"
              aria-label="Ortak aktivasyon kodu"
            />
            <Button type="submit" size="sm" disabled={savingCode || codeDraft.trim() === sharedCode}>
              {savingCode ? <Loader2 className="size-4 animate-spin" /> : codeSaved ? <Check className="size-4" /> : <Save className="size-4" />}
              <span>{codeSaved ? "Kaydedildi" : "Kaydet"}</span>
            </Button>
          </div>
        </form>

        {/* Manuel Kursiyer Ekleme Formu */}
        <AnimatePresence initial={false}>
          {showAdd && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={spring}
              onSubmit={addStudent}
              className="surface overflow-hidden rounded-2xl border border-signal-green/35 bg-signal-green/[0.05] p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-sm font-bold text-signal-green">
                  <UserPlus className="size-4" /> Yeni Kursiyer Ekle (Anında Erişim Açılır)
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="grid size-8 place-items-center rounded-lg bg-white/5 text-white/60 hover:text-white cursor-pointer"
                  aria-label="Kapat"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <input name="adSoyad" required placeholder="Ad Soyad *" className="field h-11 text-sm" />
                <input name="telefon" required placeholder="05XX XXX XX XX *" className="field h-11 text-sm" />
                <input name="sinif" placeholder="Sınıf (örn: B - Manuel)" className="field h-11 text-sm" />
                <input name="ozelSifre" placeholder="Özel şifre (isteğe bağlı)" className="field h-11 text-sm" />
              </div>
              {addErr && <p className="mt-2 text-xs text-brand-300">{addErr}</p>}
              <div className="mt-4 flex justify-end gap-2">
                <Button type="button" variant="secondary" size="sm" onClick={() => setShowAdd(false)}>
                  Vazgeç
                </Button>
                <Button type="submit" size="sm" disabled={adding}>
                  {adding ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />} Kaydet ve Erişimi Aç
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/40" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="İsim, telefon, sınıf veya özel şifre ara…"
            className="field pl-11"
            aria-label="Başvurularda ara"
          />
        </div>

        {storage === "bellek" && (
          <p className="rounded-xl border border-amber-brand/30 bg-amber-brand/10 p-3 text-sm text-amber-brand">
            Uyarı: GCS bağlantısı yok, kayıtlar geçici bellekte tutuluyor.
          </p>
        )}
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
                <motion.li
                  key={b.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={spring}
                  className="surface flex flex-col gap-4 p-5 lg:flex-row lg:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-bold">{b.adSoyad}</h2>
                      <span className={cx("rounded-full px-2 py-0.5 text-[11px] font-bold", DURUM[b.durum].c)}>
                        {DURUM[b.durum].l}
                      </span>
                      {b.durum === "kayit-oldu" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-signal-green/35 bg-signal-green/10 px-2 py-0.5 text-[11px] font-semibold text-signal-green">
                          <Unlock className="size-3" aria-hidden /> e-Sınav Açık
                        </span>
                      )}
                      {b.ozelSifre && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-brand/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-brand">
                          <KeyRound className="size-3" aria-hidden /> {b.ozelSifre}
                        </span>
                      )}
                      <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-white/60">
                        {b.tur === "on-kayit" ? "Ön kayıt" : "İletişim"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-white/60">
                      {b.telefon}
                      {b.sinif ? ` · ${b.sinif}` : ""}
                      {b.zaman ? ` · ${b.zaman}` : ""} ·{" "}
                      {new Date(b.tarih).toLocaleString("tr-TR", { dateStyle: "medium", timeStyle: "short" })}
                    </p>
                    {b.mesaj && <p className="mt-2 rounded-xl bg-white/5 p-3 text-sm text-white/75">{b.mesaj}</p>}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`tel:${b.telefon}`}
                      className="grid size-11 place-items-center rounded-xl bg-white/5 hover:bg-white/10"
                      aria-label={`${b.adSoyad} ara`}
                    >
                      <Phone className="size-4" />
                    </a>
                    <a
                      href={buildWhatsappUrl(b)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cx(
                        "grid size-11 place-items-center rounded-xl transition-colors",
                        b.durum === "kayit-oldu"
                          ? "bg-signal-green/15 text-signal-green hover:bg-signal-green/25"
                          : "bg-white/5 hover:bg-white/10",
                      )}
                      title={b.durum === "kayit-oldu" ? "WhatsApp ile erişim açıldı mesajı gönder" : "WhatsApp"}
                      aria-label="WhatsApp"
                    >
                      <MessageCircle className="size-4" />
                    </a>
                    <select
                      value={b.durum}
                      onChange={(e) => setDurum(b.id, e.target.value as Basvuru["durum"])}
                      className="field h-11 w-auto"
                      aria-label="Durum"
                    >
                      {(Object.keys(DURUM) as Basvuru["durum"][]).map((d) => (
                        <option key={d} value={d}>
                          {DURUM[d].l}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => remove(b.id)}
                      className="grid size-11 place-items-center rounded-xl text-white/50 hover:bg-brand-500/15 hover:text-brand-300 cursor-pointer"
                      aria-label="Sil"
                    >
                      <Trash2 className="size-4" />
                    </button>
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
