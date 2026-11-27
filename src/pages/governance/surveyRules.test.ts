import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

const html = readFileSync("public/your-voice.html", "utf8");
const start = html.indexOf("function validate() {");
const end = html.indexOf("async function submitForm", start);
if (start < 0 || end < 0) throw new Error("Survey validation function is missing");
const validation = html.slice(start, end);
const schemaText = html.match(/^const SCHEMA = (\{.*\});$/m)?.[1];
if (!schemaText) throw new Error("Survey schema is missing");
const schema = JSON.parse(schemaText) as {
  version?: string;
  privacyVersion?: string;
  fields?: Array<{ id?: string; type?: string; label?: string; note?: string; when?: unknown; required?: boolean; step?: number; options?: string[]; optionsByPath?: Record<string, string[]> }>;
};

function validateConsent(ageConfirmed: boolean, healthConsent: boolean) {
  return runInNewContext(`${validation}\nvalidate();`, {
    path: "other",
    step: 1,
    rawValues: () => ({}),
    visibleFields_: () => [],
    setErr: () => {},
    $: (id: string) => ({ checked: id === "c18" ? ageConfirmed : healthConsent }),
  });
}

describe("Live survey consent requirements", () => {
  it("rejects Part 1 without the 16-or-over confirmation", () => {
    expect(validateConsent(false, true)).toEqual(["__c18"]);
  });

  it("rejects Part 1 without explicit health-data consent", () => {
    expect(validateConsent(true, false)).toEqual(["__cdata"]);
  });

  it("accepts both confirmations", () => {
    expect(validateConsent(true, true)).toEqual([]);
  });
});

describe("Live survey SF6 and PN5 schema", () => {
  it("uses form version SF6 and privacy notice PN5 throughout", () => {
    expect(schema.version).toBe("SF6");
    expect(schema.privacyVersion).toBe("PN5");
    expect(html).toContain("Form version SF6, privacy notice version PN5.");
    expect(html).toContain("surveyVersion: SCHEMA.version, privacyVersion: SCHEMA.privacyVersion");
  });

  it("asks about wellbeing, money and housing only for people aged 18 or over, and signposts 16 and 17 year olds", () => {
    const adultBands = ["18 to 24", "25 to 34", "35 to 44", "45 to 54", "55 to 64", "65 or over"];
    for (const id of ["wellbeing", "finances", "housing", "housingRisk"]) {
      const field = schema.fields?.find(item => item.id === id);
      expect(field?.when, id).toEqual({ field: "ageBand", in: adultBands });
    }
    const section = schema.fields?.find(item => item.type === "section" && item.label === "If you are 16 or 17");
    expect(section).toBeDefined();
    expect(section?.note).toContain("Childline");
    expect(section?.note).toContain("85258");
  });

  it("uses the secure database endpoint and stays noindex and nofollow", () => {
    expect(html).toContain('<meta name="robots" content="noindex, nofollow">');
    expect(html).toContain('ENDPOINT: "https://gbozqvqcriniwfptngzr.supabase.co/functions/v1/submit-survey"');
  });

  it("keeps the new optional wellbeing and circumstances questions optional with Prefer not to say", () => {
    for (const id of ["housing", "housingRisk", "finances", "workSkills", "unmetNeed", "wellbeing"]) {
      const field = schema.fields?.find(item => item.id === id);
      expect(field, id).toBeDefined();
      expect(field?.step, id).toBe(2);
      expect(field?.required, id).not.toBe(true);
      const options = field?.options ?? Object.values(field?.optionsByPath ?? {}).flat();
      expect(options, id).toContain("Prefer not to say");
    }
  });
});