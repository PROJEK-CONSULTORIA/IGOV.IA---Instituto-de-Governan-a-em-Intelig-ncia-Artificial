import { describe, expect, test } from "bun:test";
import { executiveWorkshop } from "./solutions-workshop";

describe("Executive workshop requirements", () => {
  test("lasts four days with one program day per day", () => {
    expect(executiveWorkshop.durationDays).toBe(4);
    expect(executiveWorkshop.days).toHaveLength(4);
  });
  test("plans initiatives for 3, 6, 12 and 24 months", () => {
    expect(executiveWorkshop.roadmapMonths).toEqual([3, 6, 12, 24]);
  });
});