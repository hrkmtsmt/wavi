/** Google Analytics 4, and the consent it needs. Visitors in Europe are asked first, and nothing of Google Analytics loads until they allow it; elsewhere it loads right away. Anyone can change the choice on the privacy page. */
const measurementId = "G-KFMR7DPW99";
const productionHost = "wavi.hrkmtsmt.dev";
const storageKey = "analytics";
const disableKey = `ga-disable-${measurementId}`;

type Choice = "granted" | "denied";
type Gtag = (...args: unknown[]) => void;

/** The European Economic Area, the United Kingdom and Switzerland, where Google's EU user consent policy asks for consent (https://www.google.com/about/company/user-consent-policy/). The EU's outermost regions and Åland have country codes of their own. */
const consentCountries = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH AX GF GP MF MQ RE YT".split(" "),
);

/** Whether to ask before measuring. An unknown country counts as one that needs it. */
export function needsConsent(country: string | undefined): boolean {
  return !country || !/^[A-Z]{2}$/.test(country) || country === "XX" || consentCountries.has(country);
}

/** The country in the text of Cloudflare's /cdn-cgi/trace, as in "loc=JP". */
export function countryIn(trace: string): string | undefined {
  return /^loc=(\w+)$/m.exec(trace)?.[1];
}

/** Cloudflare tells every site it serves which country the request came from (https://developers.cloudflare.com/fundamentals/reference/cdn-cgi-endpoint/). It isn't there on localhost. */
async function visitorCountry(): Promise<string | undefined> {
  try {
    const response = await fetch("/cdn-cgi/trace", { signal: AbortSignal.timeout(3000) });
    return response.ok ? countryIn(await response.text()) : undefined;
  } catch {
    return undefined;
  }
}

function savedChoice(): Choice | undefined {
  try {
    const value = localStorage.getItem(storageKey);
    return value === "granted" || value === "denied" ? value : undefined;
  } catch {
    return undefined;
  }
}

function saveChoice(choice: Choice): void {
  try {
    localStorage.setItem(storageKey, choice);
  } catch {}
}

let gtag: Gtag | undefined;

/** Loads the Google tag (https://developers.google.com/tag-platform/gtagjs) once. Only the production domain is measured, so localhost never loads it. Advertising features stay off, as the privacy page says (https://developers.google.com/tag-platform/security/guides/privacy). */
function turnOn(): void {
  if (location.hostname !== productionHost) return;
  const page = window as unknown as Record<string, unknown>;
  page[disableKey] = false;
  if (gtag) return;
  const dataLayer = (page.dataLayer ??= []) as unknown[];
  // The Google tag reads the arguments object itself; an array of the same values is ignored.
  gtag = function () {
    dataLayer.push(arguments);
  };
  gtag("js", new Date());
  gtag("config", measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);
}

/** Stops sending, and removes the cookies Google Analytics set. It sets them on the widest domain it can, so each one is tried. */
function turnOff(): void {
  (window as unknown as Record<string, unknown>)[disableKey] = true;
  const labels = location.hostname.split(".");
  const domains = ["", ...labels.slice(0, -1).map((_, index) => `; domain=${labels.slice(index).join(".")}`)];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
}

/** Starts measuring or asks first, and brings the banner's and the privacy page's buttons to life. Both carry the choice they make in data-analytics. */
export async function startAnalytics(): Promise<void> {
  const banner = document.querySelector<HTMLElement>(".consent");
  const status = document.querySelector<HTMLElement>("[data-analytics-status]");
  const buttons = [...document.querySelectorAll<HTMLButtonElement>("button[data-analytics]")];

  /** On the privacy page, says which choice is in effect. */
  const show = (choice: Choice | undefined) => {
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.analytics === choice));
    if (status) status.textContent = (choice && status.dataset[choice]) || "";
  };
  let answered = false;
  for (const button of buttons) {
    button.disabled = false;
    button.addEventListener("click", () => {
      const choice = button.dataset.analytics as Choice;
      answered = true;
      saveChoice(choice);
      if (choice === "granted") turnOn();
      else turnOff();
      if (banner) banner.hidden = true;
      show(choice);
    });
  }

  // GA4's automatic file_download doesn't know .dmg (https://support.google.com/analytics/answer/9216061), and its name is reserved, so the download buttons send an event of their own.
  document.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a.download");
    if (link) gtag?.("event", "download", { link_id: link.id, link_url: link.href });
  });

  const saved = savedChoice();
  if (saved) {
    show(saved);
    if (saved === "granted") turnOn();
    else turnOff();
    return;
  }
  const ask = needsConsent(await visitorCountry());
  // The visitor may have chosen on the privacy page while the country was on its way.
  if (answered) return;
  if (ask) {
    show("denied");
    if (banner) banner.hidden = false;
  } else {
    show("granted");
    turnOn();
  }
}

if (import.meta.vitest) {
  const { afterEach, beforeEach, describe, expect, it, vi } = import.meta.vitest;

  describe("needsConsent", () => {
    it.each(["DE", "FR", "IS", "NO", "LI", "GB", "CH", "RE"])("asks in %s", (country) => expect(needsConsent(country)).toBe(true));
    it.each(["JP", "US", "CA", "AU"])("doesn't ask in %s", (country) => expect(needsConsent(country)).toBe(false));
    it.each([undefined, "", "XX", "T1"])("asks when the country is unknown (%s)", (country) => expect(needsConsent(country)).toBe(true));
  });

  describe("countryIn", () => {
    it("reads the country, not the data center", () => {
      expect(countryIn("h=wavi.hrkmtsmt.dev\ncolo=NRT\nloc=JP\ntls=TLSv1.3\n")).toBe("JP");
      expect(countryIn("<!doctype html>")).toBeUndefined();
    });
  });

  describe("startAnalytics", () => {
    const tag = () => document.head.querySelector("script[src*=googletagmanager]");
    const banner = () => document.querySelector<HTMLElement>(".consent")!;
    const press = (choice: Choice) => document.querySelector<HTMLButtonElement>(`button[data-analytics=${choice}]`)!.click();
    /** Each visit is a new page, where the tag has not loaded yet. */
    const visit = async (country: string, host = productionHost) => {
      vi.stubGlobal("location", { hostname: host });
      vi.stubGlobal("fetch", async () => new Response(`loc=${country}\n`));
      gtag = undefined;
      document.head.innerHTML = "";
      document.body.innerHTML = `<div class="consent" hidden><button data-analytics="denied" disabled></button><button data-analytics="granted" disabled></button></div>`;
      await startAnalytics();
    };
    beforeEach(() => localStorage.clear());
    afterEach(() => vi.unstubAllGlobals());

    it("loads nothing in Europe until the visitor allows it, and remembers that", async () => {
      await visit("DE");
      expect([banner().hidden, tag()]).toEqual([false, null]);
      press("granted");
      expect(banner().hidden).toBe(true);
      expect(tag()).toBeTruthy();
      await visit("DE");
      expect(banner().hidden).toBe(true);
      expect(tag()).toBeTruthy();
    });

    it("never loads after a no, and doesn't ask again", async () => {
      await visit("DE");
      press("denied");
      expect([banner().hidden, tag()]).toEqual([true, null]);
      await visit("DE");
      expect([banner().hidden, tag()]).toEqual([true, null]);
    });

    it("loads without asking elsewhere, unless the visitor said no", async () => {
      await visit("JP");
      expect(banner().hidden).toBe(true);
      expect(tag()).toBeTruthy();
      document.cookie = "_ga=GA1.1.1; path=/";
      press("denied");
      expect(document.cookie).not.toContain("_ga");
      expect((window as unknown as Record<string, unknown>)[disableKey]).toBe(true);
      await visit("JP");
      expect(tag()).toBeNull();
    });

    it("never loads off the production domain", async () => {
      await visit("JP", "localhost");
      expect(tag()).toBeNull();
    });
  });
}
