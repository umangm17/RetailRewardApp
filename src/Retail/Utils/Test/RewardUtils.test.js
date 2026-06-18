import { calculateRewardPoints } from "../rewardUtils";

describe("calculateRewardPoints", () => {
  test("returns 0 for amount below 50", () => {
    expect(calculateRewardPoints(40)).toBe(0);
  });

  test("returns correct points between 50 and 100", () => {
    expect(calculateRewardPoints(80)).toBe(30);
  });

  test("returns correct points above 100", () => {
    expect(calculateRewardPoints(120)).toBe(90);
  });

  test("returns 0 for null", () => {
    expect(calculateRewardPoints(null)).toBe(0);
  });

  test("returns 0 for undefined", () => {
    expect(calculateRewardPoints(undefined)).toBe(0);
  });

  test("returns 0 for invalid string", () => {
    expect(calculateRewardPoints("abc")).toBe(0);
  });

  test("returns 0 for empty string", () => {
    expect(calculateRewardPoints("")).toBe(0);
  });
});
