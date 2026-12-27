import type { RequestEventCommon } from "@builder.io/qwik-city";

export const LANGUAGES = ["en", "id"] as const;
export type Language = (typeof LANGUAGES)[number];

const YEAR = 31536000;

/** "id-ID,id;q=0.9" and "id_ID" are "id". Anything but en and id is null. */
export function normalizeSupportedLanguage(
  value?: string | null,
): Language | null {
  const base = value
    ?.trim()
    .toLowerCase()
    .split(/[-_,;]/)[0];
  return LANGUAGES.find((lang) => lang === base) ?? null;
}

/**
 * Close enough to Indonesian to read it better than English: Javanese,
 * Sundanese and Malay ("jw" is an old code for Javanese).
 */
const READS_INDONESIAN = ["jv", "jw", "su", "ms"];

/**
 * The first language in the browser's list that we have. "jv,id;q=0.9" is
 * Indonesian: the whole list counts, not only its first entry.
 */
function browserLanguage(header?: string | null): Language | null {
  const codes = (header ?? "")
    .split(",")
    .map((entry) => {
      const [code, ...params] = entry.trim().toLowerCase().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return {
        // Old Android phones still say "in" for Indonesian.
        code: code.split("-")[0].replace(/^in$/, "id"),
        q: q ? Number(q.trim().slice(2)) : 1,
      };
    })
    .filter(({ q }) => q > 0)
    .sort((a, b) => b.q - a.q)
    .map(({ code }) => code);
  return (
    codes
      .map((code) =>
        READS_INDONESIAN.includes(code)
          ? "id"
          : normalizeSupportedLanguage(code),
      )
      .find(Boolean) ?? null
  );
}

export const homeUrl = (lang: Language) => (lang === "id" ? "/id/" : "/");

/** Both home pages have their own address, so search engines find each one. */
export const isHome = (path: string) => path === "/" || /^\/id\/?$/.test(path);

/** A plain link that switches the language, also without JavaScript. */
export function languageHref(url: URL, lang: Language) {
  const params = new URLSearchParams(url.search);
  params.set("lang", lang);
  return `${isHome(url.pathname) ? homeUrl(lang) : url.pathname}?${params}`;
}

const visitorLanguage = (
  cookie: RequestEventCommon["cookie"],
  request: Request,
) =>
  normalizeSupportedLanguage(cookie.get("lang")?.value) ??
  browserLanguage(request.headers.get("accept-language"));

export const LANGUAGE_BAR_COOKIE = "language_bar";

/**
 * The language a home page offers in a bar at the top, if any:
 * - /id/ offers English to a visitor who reads something else.
 * - "/" offers Indonesian to an English browser in Indonesia, where many people
 *   keep their phone in English. The country (sent by Vercel) is only a hint: it
 *   never picks the language, or tourists would get a page they cannot read.
 * Search engines send no language and never see a bar.
 */
export function offerLanguage(ev: RequestEventCommon): Language | null {
  const { cookie, request, url } = ev;
  const browser = request.headers.get("accept-language");
  if (!browser || cookie.get(LANGUAGE_BAR_COOKIE)?.value === "off") return null;

  if (url.pathname !== "/") {
    return visitorLanguage(cookie, request) === "id" ? null : "en";
  }
  const chose = normalizeSupportedLanguage(cookie.get("lang")?.value);
  const inIndonesia = request.headers.get("x-vercel-ip-country") === "ID";
  return !chose && inIndonesia && browserLanguage(browser) === "en"
    ? "id"
    : null;
}

/**
 * Picks the language like the app does: the reader's own choice, then the
 * `lang` cookie (same name and values as the app), then the browser's list, then
 * English. The /id/ address is always Indonesian.
 */
export function handleLanguage(ev: RequestEventCommon) {
  const { url, cookie, request, headers } = ev;
  headers.set("Vary", "Accept-Language, Cookie, X-Vercel-IP-Country");

  const choice = normalizeSupportedLanguage(url.searchParams.get("lang"));
  if (choice) {
    cookie.set("lang", choice, { path: "/", maxAge: YEAR, sameSite: "lax" });
    url.searchParams.delete("lang");
    const path = isHome(url.pathname) ? homeUrl(choice) : url.pathname;
    throw ev.redirect(302, path + url.search);
  }

  const lang = visitorLanguage(cookie, request) ?? "en";

  if (isHome(url.pathname)) {
    if (url.pathname === "/" && lang === "id") {
      throw ev.redirect(302, homeUrl("id") + url.search);
    }
    ev.locale(url.pathname === "/" ? "en" : "id");
    return;
  }
  ev.locale(lang);
}
