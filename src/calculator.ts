// Generated from the fpv-calculators core (https://github.com/fpvdroneracing/fpv-calculators). Do not edit by hand.
// Input checks, result lines with the rounding and wording of fpvdrone.racing/tools/thrust-to-weight-calculator, and `report`.
import { TWR_LIMITS, hoverThrustShare, spareWeightG, thrustPerMotorForRatio, thrustToWeight, totalThrustG, twrClass, type TwrClass } from "./thrust.js";
import { LABELS } from "./labels.js";
import { TEXTS, type Locale } from "./texts.js";

export type ComputeError = "invalid" | "overlapInvalid" | "usableInvalid" | "rateInvalid" | "packsInvalid";
export type Computed<T> = { ok: true; value: T } | { ok: false; error: ComputeError };

const bad = (error: ComputeError = "invalid"): { ok: false; error: ComputeError } => ({ ok: false, error });
const num = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const pos = (v: unknown): v is number => num(v) && v > 0;

export interface ThrustInput {
  thrustPerMotorG: number; // maximum thrust of one motor with its propeller, in grams
  motors?: number; // 1–12, default 4
  weightG: number; // all-up weight in grams
}

export interface ThrustResult {
  totalG: number;
  ratio: number;
  hoverPct: number; // share of maximum thrust needed to hover
  class: TwrClass;
  spareG: number; // weight that can be added before the ratio falls to 2:1 (negative: already below)
  need: { minimum: number; cinematic: number; freestyle: number; racing: number }; // thrust per motor for 2:1, 3:1, 5:1, 10:1
}

export function computeThrust(i: ThrustInput): Computed<ThrustResult> {
  const motors = i.motors ?? 4;
  if (!pos(i.thrustPerMotorG) || !pos(i.weightG)) return bad();
  if (!num(motors) || !Number.isInteger(motors) || motors < 1 || motors > 12) return bad();
  const ratio = thrustToWeight(i.thrustPerMotorG, motors, i.weightG);
  const need = (r: number) => thrustPerMotorForRatio(i.weightG, motors, r);
  return {
    ok: true,
    value: {
      totalG: totalThrustG(i.thrustPerMotorG, motors),
      ratio,
      hoverPct: hoverThrustShare(ratio) * 100,
      class: twrClass(ratio),
      spareG: spareWeightG(i.thrustPerMotorG, motors, i.weightG),
      need: { minimum: need(TWR_LIMITS.minimum), cinematic: need(TWR_LIMITS.cinematic), freestyle: need(TWR_LIMITS.freestyle), racing: need(TWR_LIMITS.racing) },
    },
  };
}

export interface Row { label: string; value: string }
export interface Lines { rows: Row[]; notes: string[] }

const tag = (l: Locale) => (l === "ro" ? "ro-RO" : "en-GB");
const fmt = (l: Locale, n: number, digits: number) =>
  new Intl.NumberFormat(tag(l), { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);

/** Fills "{name}" and "{name, plural, one {# x} other {# y}}" placeholders. */
export function fill(template: string, values: Record<string, number>, locale: Locale): string {
  const plural = template.replace(/\{(\w+), plural, ((?:\w+ \{[^{}]*\}\s*)+)\}/g, (_, name: string, forms: string) => {
    const n = values[name];
    const map: Record<string, string> = {};
    for (const m of forms.matchAll(/(\w+) \{([^{}]*)\}/g)) map[m[1]] = m[2];
    const form = map[new Intl.PluralRules(tag(locale)).select(n)] ?? map.other ?? "";
    return form.replace(/#/g, String(n));
  });
  return plural.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name]));
}

export function thrustLines(r: ThrustResult, l: Locale): Lines {
  const t = LABELS[l].thrust;
  return {
    rows: [
      { label: t.ratio, value: `${fmt(l, r.ratio, 2)} : 1` },
      { label: t.verdict, value: t.class[r.class] },
      { label: t.total, value: `${fmt(l, r.totalG, 0)} g` },
      { label: t.hover, value: `${fmt(l, r.hoverPct, 1)} %` },
      ...(r.spareG > 0 ? [{ label: t.spare, value: `${fmt(l, r.spareG, 0)} g` }] : []),
      { label: t.need.minimum, value: `${fmt(l, r.need.minimum, 0)} g` },
      { label: t.need.cinematic, value: `${fmt(l, r.need.cinematic, 0)} g` },
      { label: t.need.freestyle, value: `${fmt(l, r.need.freestyle, 0)} g` },
      { label: t.need.racing, value: `${fmt(l, r.need.racing, 0)} g` },
    ],
    notes: [t.advice[r.class]],
  };
}

export interface Report {
  title: string;
  ok: boolean;
  /** Present when ok is false: what to fix. */
  message?: string;
  values?: ThrustResult;
  rows: Row[];
  notes: string[];
  factorsTitle: string;
  factors: readonly string[];
  disclaimer: string;
  url: string;
}

/** Checks the input, runs the maths and returns the values, the formatted lines, the factors that change real results and the no-liability note. */
export function report(input: ThrustInput, locale: Locale = "en"): Report {
  const text = TEXTS[locale];
  const base = { title: text.title, factorsTitle: text.factorsTitle, factors: text.factors, disclaimer: text.disclaimer, url: TEXTS.url[locale] };
  const c: Computed<ThrustResult> = typeof input === "object" && input !== null ? computeThrust(input) : { ok: false, error: "invalid" };
  if (!c.ok) {
    const L = LABELS[locale];
    return { ...base, ok: false, message: L.invalid, rows: [], notes: [] };
  }
  return { ...base, ok: true, values: c.value, ...thrustLines(c.value, locale) };
}
