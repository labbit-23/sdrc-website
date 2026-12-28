// Google Analytics 4, loaded only after the visitor accepts. Nothing here ever sends a query string, fragment or contact detail:
// page_location is rebuilt from origin + path only, and click events carry a placement label, never link text or numbers.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-Q7R9M2FK8K";
export const GA_CONSENT_KEY = "sdrc_analytics_consent_v1"; // "granted" | "denied"

export function gaEvent(name, params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

export function gaPageView(pathname) {
  if (typeof window === "undefined" || typeof window.gtag !== "function" || window.__sdrcGaLastPath === pathname) return;
  window.__sdrcGaLastPath = pathname;
  gaEvent("page_view", { page_location: `${window.location.origin}${pathname}`, page_path: pathname, page_title: document.title });
}

export function loadGa() {
  if (typeof window === "undefined" || window.__sdrcGaLoaded || !GA_ID) return;
  window.__sdrcGaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  gaPageView(window.location.pathname);
}
