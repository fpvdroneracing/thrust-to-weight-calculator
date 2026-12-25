import { describe, expect, it } from "vitest";
import { hoverThrustShare, spareWeightG, thrustPerMotorForRatio, thrustToWeight, totalThrustG, twrClass } from "./thrust";

describe("thrust-to-weight maths", () => {
  it("4 × 1500 g on a 650 g quad → 6000 g, 9.23:1, hover at 10.8 % of max thrust", () => {
    expect(totalThrustG(1500, 4)).toBe(6000);
    const r = thrustToWeight(1500, 4, 650);
    expect(r).toBeCloseTo(9.23, 2);
    expect(hoverThrustShare(r)).toBeCloseTo(0.1083, 4);
  });
  it("1 kg quad needs 500 g per motor for 2:1 (the rule-of-thumb minimum)", () => {
    expect(thrustPerMotorForRatio(1000, 4, 2)).toBe(500);
    expect(thrustToWeight(500, 4, 1000)).toBe(2);
  });
  it("classes at the published thresholds", () => {
    expect(twrClass(1.9)).toBe("tooLow");
    expect(twrClass(2)).toBe("minimum");
    expect(twrClass(3)).toBe("cinematic");
    expect(twrClass(4.99)).toBe("cinematic");
    expect(twrClass(5)).toBe("freestyle");
    expect(twrClass(10)).toBe("racing");
  });
  it("spare weight before the ratio falls to 2:1", () => {
    expect(spareWeightG(1500, 4, 650)).toBe(2350);
    expect(spareWeightG(300, 4, 700)).toBe(-100);
    expect(spareWeightG(1500, 4, 650, 5)).toBe(550);
  });
  it("rejects nonsense", () => {
    expect(() => thrustToWeight(1500, 4, 0)).toThrow();
    expect(() => totalThrustG(1500, 0)).toThrow();
    expect(() => twrClass(0)).toThrow();
  });
});
