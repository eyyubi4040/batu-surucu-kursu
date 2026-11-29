# Batu Sürücü Kursu

Ehliyet kursu web sitesi + **MEB e-Sınav çıkmış soru tarzında deneme sistemi** + **yüklenebilir mobil uygulama (PWA)**.

## Teknoloji
- **Bun** (runtime, paket yöneticisi, üretim sunucusu)
- React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + Motion
- vite-plugin-pwa (çevrimdışı çalışma, ana ekrana ekleme, kısayollar)
- Google Cloud Storage (`eycodex/batu-surucu-kursu/`) — medya CDN'i + başvuru verisi (stateless sunucu)

## Komutlar
```bash
bun install
bun run dev        # Vite geliştirme sunucusu (5173) — /api istekleri 3000'e yönlenir
bun run dev:api    # API sunucusu (3000)
bun run build      # Üretim derlemesi (dist/)
bun run start      # Üretim sunucusu (dist + API)
bun run assets     # Logodan web/PWA görsellerini üret ve GCS'e yükle
```

## Sayfalar (temiz URL)
`/` · `/kurumsal` · `/ehliyet-siniflari` · `/sinav` · `/sinav/deneme/1..12` · `/sinav/konu/{trafik|ilkyardim|motor|adab}` · `/sinav/hizli` · `/sinav/tekrar` · `/sinav/yanlislarim` · `/iletisim` · `/on-kayit` · `/yonetim`

## e-Sınav sistemi
- 200 çözümlü soru (`src/data/q-*.ts`), 37 vektörel trafik işareti (`src/components/TrafficSign.tsx`)
- Deneme: 50 soru / 45 dk / baraj 70; dağılım 23-12-9-6. Deneme 1–4 birbirinden tamamen farklı sorular içerir.
- Konu testi, hızlı test ve yanlış tekrarı: anında doğru/yanlış + çözüm
- İlerleme, yanlış defteri ve istatistikler cihazda (localStorage); yarım kalan deneme kaldığı yerden devam eder
- Klavye: `1-4` / `A-D` şık seç, `←/→` gezin
- Yeni soru eklemek için ilgili `q-*.ts` dosyasına `Question` tipine uygun nesne eklemek yeterlidir.

## Dokploy
Dockerfile hazırdır (çok aşamalı Bun build). Ortam değişkenleri için `.env.example`:
`ADMIN_PASSWORD`, `ADMIN_SECRET`, `GCP_SERVICE_ACCOUNT` (JSON veya base64). Health check: `/health`.

## İletişim bilgileri
Telefon, adres, WhatsApp, istatistikler: `src/config/site.ts`
