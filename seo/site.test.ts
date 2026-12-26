import { existsSync, readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import { locales } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getHexFromTemperature } from "@/lib/functions";
import {
  googleVerification,
  languageUrls,
  localeUrl,
  siteUrl,
} from "@/lib/site";
import { isBlocked, meta, tags, texts } from "./html";

/**
 * Checks that Google can open, read and index every page.
 *
 * Reads the build in `out/`, or the published site when SEO_BASE_URL is set.
 * It cannot tell whether Google has indexed a page: only Search Console can.
 */
const baseUrl = process.env.SEO_BASE_URL?.replace(/\/$/, "");

type Reply = { status: number; robotsHeader: string; body: string };

/** Opens a public address of the site, in `out/` or on the web. */
async function open(url: string): Promise<Reply> {
  const path = url.slice(siteUrl.length);

  if (!baseUrl) {
    const file = `out${path}${path.endsWith("/") ? "index.html" : ""}`;
    return existsSync(file)
      ? { status: 200, robotsHeader: "", body: readFileSync(file, "utf8") }
      : { status: 404, robotsHeader: "", body: "" };
  }

  // A redirect would mean that the address given to Google is not the real one.
  const response = await fetch(baseUrl + path, { redirect: "manual" });
  return {
    status: response.status,
    robotsHeader: response.headers.get("x-robots-tag") ?? "",
    body: await response.text(),
  };
}

describe.each(locales)("page in %s", (locale) => {
  const url = localeUrl(locale);
  let page: Reply;

  beforeAll(async () => {
    page = await open(url);
  });

  it("opens", () => {
    expect(page.status).toBe(200);
  });

  it("allows indexing", () => {
    const rules = [
      page.robotsHeader,
      meta(page.body, "robots"),
      meta(page.body, "googlebot"),
    ].join();
    expect(rules).not.toMatch(/noindex|none/i);
  });

  it("has its language, title, description and heading", () => {
    const { title, description } = getContent(locale).meta;
    expect(tags(page.body, "html")[0]?.lang).toBe(locale);
    expect(texts(page.body, "title")[0]).toBe(title);
    expect(meta(page.body, "description")).toBe(description);
    expect(texts(page.body, "h1")).toHaveLength(1);
  });

  it("points to itself and to every language", () => {
    const links = tags(page.body, "link");
    const canonical = links.filter((link) => link.rel === "canonical");
    expect(canonical.map((link) => link.href)).toEqual([url]);

    const alternates = links.filter((link) => link.hreflang);
    expect(
      Object.fromEntries(alternates.map((link) => [link.hreflang, link.href])),
    ).toEqual(languageUrls);
  });

  it("has the color chart in the HTML, without JavaScript", () => {
    const cells = texts(page.body, "td");
    expect(cells).toContain(getHexFromTemperature(3000));
  });

  it.skipIf(!googleVerification)("has the Search Console tag", () => {
    expect(meta(page.body, "google-site-verification")).toBe(
      googleVerification,
    );
  });
});

describe("site", () => {
  it("lists every page in the sitemap", async () => {
    const sitemap = await open(`${siteUrl}/sitemap.xml`);
    expect(sitemap.status).toBe(200);
    expect(texts(sitemap.body, "loc").sort()).toEqual(
      locales.map(localeUrl).sort(),
    );
  });

  it("has the sharing image", async () => {
    expect((await open(`${siteUrl}/og.png`)).status).toBe(200);
  });

  // robots.txt belongs to the whole domain, so it is not part of the build.
  it.skipIf(!baseUrl)("is not blocked by robots.txt", async () => {
    const response = await fetch(new URL("/robots.txt", baseUrl));
    // Without the file everything is allowed; a server error stops Google.
    expect(response.status).toBeLessThan(500);
    if (!response.ok) return;

    const robots = await response.text();
    for (const locale of locales) {
      const { pathname } = new URL(localeUrl(locale));
      expect(isBlocked(robots, pathname), pathname).toBe(false);
    }
  });
});
