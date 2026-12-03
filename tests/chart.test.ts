import { describe, expect, it } from "vitest";
import { clampTooltipCenter, createTimeFormatter, monotonePath, seriesPath, timeTicks } from "../src/chart";
import type { ProviderForecast } from "../src/types";

describe("chart geometry", () => {
  it("keeps a tooltip inside both chart edges", () => {
    expect(clampTooltipCenter(20, 500, 360)).toBe(192);
    expect(clampTooltipCenter(250, 500, 360)).toBe(250);
    expect(clampTooltipCenter(480, 500, 360)).toBe(308);
  });

  it("generates a continuous monotone cubic path", () => {
    const path = monotonePath([{ x: 0, y: 100 }, { x: 10, y: 0 }, { x: 20, y: 100 }]);
    expect(path).toMatch(/^M 0.00 100.00 C /);
    expect((path.match(/ C /g) ?? [])).toHaveLength(2);
  });

  it("clamps negative and over-scale series values to the plot bounds", () => {
    const provider: ProviderForecast = {
      entityId: "sensor.a", provider: "a", locationId: "u", locationName: "U", unavailable: false,
      points: [
        { datetime: "2026-01-01T00:00:00Z", interval_minutes: 5, precipitation: 0, precipitation_intensity: -1, start: 0, end: 300000, middle: 150000 },
        { datetime: "2026-01-01T00:05:00Z", interval_minutes: 5, precipitation: 2, precipitation_intensity: 20, start: 300000, end: 600000, middle: 450000 },
      ],
    };
    const values = seriesPath(provider, { start: 0, end: 600000, maxY: 5 }).match(/-?\d+(?:\.\d+)?/g)!.map(Number);
    const yValues = values.filter((_, index) => index % 2 === 1);
    expect(Math.min(...yValues)).toBeGreaterThanOrEqual(18);
    expect(Math.max(...yValues)).toBeLessThanOrEqual(186);
  });
});

describe("time ticks", () => {
  const range = (start: string, end: string) => ({
    start: Date.parse(start), end: Date.parse(end), maxY: 1,
  });

  it("keeps the exact existing start, midpoint and end on an unaligned range", () => {
    const bounds = range("2026-09-01T11:02:30Z", "2026-09-01T11:52:40Z");
    expect(timeTicks(bounds)).toEqual([bounds.start, Date.parse("2026-09-01T11:27:35Z"), bounds.end]);
  });

  it("aligns to clock minutes in the HA timezone across local midnight", () => {
    // UTC+05:45 places full local hours at :15 UTC.
    const bounds = range("2026-09-01T17:02:30Z", "2026-09-01T19:15:00Z");
    expect(timeTicks(bounds, 60, "Asia/Kathmandu")).toEqual([
      Date.parse("2026-09-01T17:15:00Z"),
      Date.parse("2026-09-01T18:15:00Z"),
      Date.parse("2026-09-01T19:15:00Z"),
    ]);
  });

  it("keeps both occurrences of 02:00 at distinct positions when Dutch summer time ends", () => {
    const bounds = range("2026-10-24T23:58:00Z", "2026-10-25T02:00:00Z");
    expect(timeTicks(bounds, 60, "Europe/Amsterdam")).toEqual([
      Date.parse("2026-10-25T00:00:00Z"), Date.parse("2026-10-25T01:00:00Z"), bounds.end,
    ]);
  });

  it("shows the actual bounds when a short forecast contains no interval tick", () => {
    const bounds = range("2026-09-01T11:02:30Z", "2026-09-01T11:04:00Z");
    expect(timeTicks(bounds, 15, "UTC")).toEqual([bounds.start, bounds.end]);
  });
});

describe("time format", () => {
  const utc = Date.parse("2026-07-22T22:00:00Z");

  it("can force AM/PM for a locale that normally uses 24 hours", () => {
    const parts = createTimeFormatter("nl-NL", "Europe/Amsterdam", "12h").formatToParts(utc);
    expect(parts).toEqual(expect.arrayContaining([
      expect.objectContaining({ type: "hour", value: "12" }),
      expect.objectContaining({ type: "dayPeriod" }),
    ]));
  });

  it("keeps locale defaults in explicit auto mode", () => {
    for (const language of ["en-US", "nl-NL"]) {
      const expected = new Intl.DateTimeFormat(language, {
        hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam",
      });
      expect(createTimeFormatter(language, "Europe/Amsterdam", "auto").format(utc)).toBe(expected.format(utc));
    }
  });
});
