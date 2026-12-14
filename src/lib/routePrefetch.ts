/**
 * Menü ve sekme tıklamalarında sıfır gecikme (anında geçiş) için merkezi rota ön yükleyicisi.
 * Her rota yalnızca bir kez yüklenir; dokunma anında (onPointerDown / onTouchStart) veya
 * sayfa boşa çıktığında (requestIdleCallback) arka planda önbelleğe alınır.
 */
export const routeLoaders = {
  "/kurumsal": () => import("../pages/Kurumsal"),
  "/ehliyet-siniflari": () => import("../pages/EhliyetSiniflari"),
  "/sinav": () => import("../pages/exam/SinavHub"),
  "/sinav/yanlislarim": () => import("../pages/exam/Yanlislarim"),
  "/sinav/runner": () => import("../pages/exam/ExamRunner"),
  "/trafik-levhalari": () => import("../pages/exam/TrafikLevhalari"),
  "/iletisim": () => import("../pages/Iletisim"),
  "/on-kayit": () => import("../pages/OnKayit"),
  "/yonetim": () => import("../pages/Yonetim"),
  "/not-found": () => import("../pages/NotFound"),
} as const;

type RouteKey = keyof typeof routeLoaders;

const prefetched = new Set<string>();

export function prefetchRoute(to: string) {
  let key: RouteKey | null = null;
  if (to in routeLoaders) {
    key = to as RouteKey;
  } else if (to === "/sinav/levhalar") {
    key = "/trafik-levhalari";
  } else if (to.startsWith("/sinav/deneme") || to.startsWith("/sinav/konu") || to === "/sinav/hizli" || to === "/sinav/tekrar") {
    key = "/sinav/runner";
  }
  if (!key || prefetched.has(key)) return;
  prefetched.add(key);
  routeLoaders[key]().catch(() => {
    prefetched.delete(key!);
  });
}

let idleScheduled = false;

/** Ana sayfa çizildikten sonra temel menü rotalarını arka planda sessizce hazırlar */
export function prefetchCoreRoutes() {
  if (idleScheduled || typeof window === "undefined") return;
  idleScheduled = true;

  const core: RouteKey[] = [
    "/kurumsal",
    "/ehliyet-siniflari",
    "/on-kayit",
    "/iletisim",
    "/trafik-levhalari",
    "/sinav",
  ];

  const run = () => {
    core.forEach((path, idx) => {
      window.setTimeout(() => prefetchRoute(path), idx * 180);
    });
  };

  if ("requestIdleCallback" in window) {
    (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void }).requestIdleCallback(run, {
      timeout: 1800,
    });
  } else {
    window.setTimeout(run, 1200);
  }
}
