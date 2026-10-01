// Domena docelowa strony. Wszystkie odwołania do adresu strony
// (metadane, sitemap, robots.txt, dane strukturalne, stopka) mają czerpać wyłącznie stąd.
export const PLACEHOLDER_DOMAIN = "kalujad.biz";
export const SITE_URL = `https://${PLACEHOLDER_DOMAIN}`;

export const siteConfig = {
  domain: PLACEHOLDER_DOMAIN,
  url: SITE_URL,
  locale: "pl_PL",
  language: "pl",
  region: "PL",
  titleDefault:
    "Przeglądarkowa strategia turowa dla jednego gracza — kampania bez presji czasu",
  titleTemplate: "%s",
  description:
    "Turowa gra strategiczna dla jednego gracza, rozgrywana w przeglądarce bez instalacji. Zarządzasz jedną osadą przez dekady w grze — zasoby, technologia, dyplomacja z frakcjami sterowanymi przez komputer i mapa odsłaniana krok po kroku, we własnym tempie.",
  contactEmail: process.env.CONTACT_EMAIL ?? "kontakt@" + PLACEHOLDER_DOMAIN,
} as const;
