import { lazy, Suspense, useEffect } from "react";
import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import { PageLoader } from "./components/ui";
import Home from "./pages/Home";
import { prefetchCoreRoutes, routeLoaders } from "./lib/routePrefetch";

const Kurumsal = lazy(routeLoaders["/kurumsal"]);
const EhliyetSiniflari = lazy(routeLoaders["/ehliyet-siniflari"]);
const SinavHub = lazy(routeLoaders["/sinav"]);
const ExamRunner = lazy(routeLoaders["/sinav/runner"]);
const Yanlislarim = lazy(routeLoaders["/sinav/yanlislarim"]);
const TrafikLevhalari = lazy(routeLoaders["/trafik-levhalari"]);
const Iletisim = lazy(routeLoaders["/iletisim"]);
const OnKayit = lazy(routeLoaders["/on-kayit"]);
const Yonetim = lazy(routeLoaders["/yonetim"]);
const NotFound = lazy(routeLoaders["/not-found"]);

export default function App() {
  useEffect(() => {
    prefetchCoreRoutes();
  }, []);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="kurumsal" element={<Kurumsal />} />
          <Route path="ehliyet-siniflari" element={<EhliyetSiniflari />} />
          <Route path="sinav" element={<SinavHub />} />
          <Route path="sinav/yanlislarim" element={<Yanlislarim />} />
          <Route path="sinav/levhalar" element={<TrafikLevhalari />} />
          <Route path="trafik-levhalari" element={<TrafikLevhalari />} />
          <Route path="iletisim" element={<Iletisim />} />
          <Route path="on-kayit" element={<OnKayit />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        {/* Sınav ekranları: dikkat dağıtmayan tam ekran düzen */}
        <Route path="sinav/deneme/:no" element={<ExamRunner mode="deneme" />} />
        <Route path="sinav/konu/:kategori" element={<ExamRunner mode="konu" />} />
        <Route path="sinav/hizli" element={<ExamRunner mode="hizli" />} />
        <Route path="sinav/tekrar" element={<ExamRunner mode="tekrar" />} />
        <Route path="yonetim" element={<Yonetim />} />
      </Routes>
    </Suspense>
  );
}
