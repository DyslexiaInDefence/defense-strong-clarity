import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PAGE_BREADCRUMBS } from "../data/pageBreadcrumbs";

const source = readFileSync("src/pages/AppgPage.tsx", "utf8");
// Visible wording only: text between tags and the quoted strings in the content lists.
const visible = [...source.matchAll(/>([^<>{}]+)</g), ...source.matchAll(/(?:title|summary|detail|date|name|role|party): "([^"]+)"/g), ...source.matchAll(/^  "([^"]+)",$/gm)].map(m => m[1] ?? "").join("\n");

describe("All Party Parliamentary Group page", () => {
  it("uses no hyphens or dashes in its visible wording", () => {
    expect(visible.length).toBeGreaterThan(1500);
    expect(visible).not.toMatch(/[-\u2013\u2014]/);
  });

  it("names no single service and uses no Parliamentary or British Dyslexia Association logo", () => {
    expect(source).not.toMatch(/\b(Army|Navy|RAF|Royal Air Force)\b/);
    expect(source).not.toMatch(/<img|\.png|\.svg|\.asset\.json/);
  });

  it("draws the trail Home, About Us, All Party Parliamentary Group for Dyslexia", () => {
    expect(source).toContain('<PageTrail crumbs={trailFor("/appg")}');
    expect(PAGE_BREADCRUMBS["/appg"]).toEqual([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }, { name: "All Party Parliamentary Group for Dyslexia" }]);
  });
});
