import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import { PageLoader } from "./components/ui";
import Home from "./pages/Home";

const Kurumsal = lazy(() => import("./pages/Kurumsal"));
const EhliyetSiniflari = lazy(() => import("./pages/EhliyetSiniflari"));
const SinavHub = lazy(() => import("./pages/exam/SinavHub"));
const ExamRunner = lazy(() => import("./pages/exam/ExamRunner"));
const Yanlislarim = lazy(() => import("./pages/exam/Yanlislarim"));
const TrafikLevhalari = lazy(() => import("./pages/exam/TrafikLevhalari"));
const Iletisim = lazy(() => import("./pages/Iletisim"));
const OnKayit = lazy(() => import("./pages/OnKayit"));
const Yonetim = lazy(() => import("./pages/Yonetim"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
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
