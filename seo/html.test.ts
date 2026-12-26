import { describe, expect, it } from "vitest";
import { isBlocked } from "./html";

describe("isBlocked", () => {
  const path = "/kelvin-to-rgb/pt/";

  it.each([
    ["User-agent: *\nDisallow: /", true],
    ["User-agent: Googlebot\nDisallow: /kelvin-to-rgb/", true],
    ["User-agent: a\nUser-agent: *\nDisallow: /*/pt/$", true],
    ["User-agent: *\nDisallow:", false],
    ["User-agent: *\nDisallow: /other/", false],
    ["User-agent: OtherBot\nDisallow: /", false],
    ["User-agent: *\nAllow: /\n\nUser-agent: OtherBot\nDisallow: /", false],
  ])("%j -> %s", (robots, blocked) => {
    expect(isBlocked(robots, path)).toBe(blocked);
  });
});
