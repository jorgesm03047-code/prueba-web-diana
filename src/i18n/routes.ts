import type { Locale, PageKey } from "./types";

export const ROUTES: Record<Locale, Record<Exclude<PageKey, "notFound">, string>> = {
  es: {
    home: "/",
    background: "/trayectoria/",
    publications: "/publicaciones/",
    contact: "/contacto/",
  },
  en: {
    home: "/en/",
    background: "/en/background/",
    publications: "/en/publications/",
    contact: "/en/contact/",
  },
};

export function getRoute(locale: Locale, page: Exclude<PageKey, "notFound">): string {
  return ROUTES[locale][page];
}

export function getAlternateRoute(locale: Locale, page: PageKey): string {
  const other: Locale = locale === "es" ? "en" : "es";
  if (page === "notFound") {
    return ROUTES[other].home;
  }
  return ROUTES[other][page];
}
