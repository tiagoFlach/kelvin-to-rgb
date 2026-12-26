/** Just enough HTML reading for the tags search engines use. */
type Attributes = Record<string, string>;

function decode(text: string): string {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, code) =>
      String.fromCodePoint(parseInt(code, 16)),
    )
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

/** The attributes of every `<name …>` tag, with lower-case names. */
export function tags(html: string, name: string): Attributes[] {
  return [...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, "gi"))].map(
    ([, attributes]) =>
      Object.fromEntries(
        [...attributes.matchAll(/([\w:-]+)="([^"]*)"/g)].map(
          ([, key, value]) => [key.toLowerCase(), decode(value)],
        ),
      ),
  );
}

/** The text inside every `<name>` element. */
export function texts(html: string, name: string): string[] {
  const element = new RegExp(`<${name}\\b[^>]*>(.*?)</${name}>`, "gis");
  return [...html.matchAll(element)].map(([, content]) =>
    decode(content.replace(/<[^>]*>/g, "")).trim(),
  );
}

export function meta(html: string, name: string): string | undefined {
  return tags(html, "meta").find(
    (tag) => (tag.name ?? tag.property)?.toLowerCase() === name,
  )?.content;
}

/**
 * Whether robots.txt keeps Google away from a path. Stricter than Google: any
 * matching Disallow counts, even if an Allow rule would win over it.
 */
export function isBlocked(robots: string, path: string): boolean {
  let agents: string[] = [];
  let inRules = false;

  for (const line of robots.split(/\r?\n/)) {
    const match = line.replace(/#.*/, "").match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/);
    if (!match) continue;
    const [, field, value] = match;

    if (field.toLowerCase() === "user-agent") {
      if (inRules) agents = [];
      inRules = false;
      agents.push(value.toLowerCase());
      continue;
    }

    inRules = true;
    if (field.toLowerCase() !== "disallow" || !value) continue;
    if (!agents.includes("*") && !agents.includes("googlebot")) continue;

    const pattern = value
      .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
      .replace(/\*/g, ".*")
      .replace(/\\\$$/, "$");
    if (new RegExp(`^${pattern}`).test(path)) return true;
  }

  return false;
}
