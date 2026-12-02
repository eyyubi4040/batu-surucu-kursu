import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App";

// Yüklü PWA uygulamasının yeni sürüm yayınlandığında önbellekte takılı kalmadan otomatik güncellenmesini sağlar.
// İlk ziyarette (hadController === false) gereksiz ikinci yükleme yapmaz.
if ("serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });
  const checkUpdate = () => {
    navigator.serviceWorker.getRegistration().then((reg) => reg?.update().catch(() => {}));
  };
  window.addEventListener("load", checkUpdate);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") checkUpdate();
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
