// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { NeerslagRadarCard } from "../src/neerslag-radar-card";
import { NeerslagRadarCardEditor } from "../src/editor";
import type { HomeAssistant, RadarConfig } from "../src/types";

const start = Date.parse("2026-07-22T22:00:00Z"); // Midnight in Amsterdam.
const base: RadarConfig = { type: "custom:neerslag-radar-card" };

function makeHass(minutes: number): HomeAssistant {
  return {
    config: { language: "en", time_zone: "Europe/Amsterdam" },
    locale: { language: "en-US" },
    states: {
      "sensor.local": {
        entity_id: "sensor.local", state: "1",
        attributes: {
          forecast_schema_version: 1, provider: "knmi", location_id: "prinsenbeek", location_name: "Prinsenbeek",
          forecast: [{
            datetime: new Date(start).toISOString(), interval_minutes: minutes,
            precipitation: 1, precipitation_intensity: 1,
          }],
        },
      },
    },
  };
}

async function mountCard(minutes: number, config = base) {
  vi.spyOn(Date, "now").mockReturnValue(start);
  const card = new NeerslagRadarCard();
  card.setConfig(config);
  card.hass = makeHass(minutes);
  document.body.append(card);
  await card.updateComplete;
  return card;
}

afterEach(() => {
  document.body.replaceChildren();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const visibleTimeLabels = (card: NeerslagRadarCard) =>
  Array.from(card.renderRoot.querySelectorAll<SVGTextElement>("text.time-tick:not([visibility='hidden'])"));

describe("rendered chart", () => {
  it("exposes the two card_mod font properties with the legacy SVG sizes", () => {
    const styles = NeerslagRadarCard.styles.cssText.replaceAll(/\s+/g, "");
    expect(styles).toContain("var(--neerslag-radar-tick-font-size,10px)");
    expect(styles).toContain("var(--neerslag-radar-axis-font-size,9px)");
  });

  it("keeps the locale, three labels and horizontal-only grid on an existing dashboard", async () => {
    const card = await mountCard(60);
    const format = new Intl.DateTimeFormat("en-US", {
      hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam",
    });
    const labels = card.renderRoot.querySelectorAll(".time-tick");
    expect(Array.from(labels, (element) => element.textContent)).toEqual(
      [0, 30, 60].map((minutes) => format.format(start + minutes * 60000)),
    );
    expect(card.renderRoot.querySelectorAll("line.grid")).toHaveLength(3);
    expect(card.renderRoot.querySelectorAll(".vertical-grid")).toHaveLength(0);
  });

  it("can add gridlines at the three default labels without setting an interval", async () => {
    const card = await mountCard(60, { ...base, show_vertical_grid: true });
    const labels = Array.from(card.renderRoot.querySelectorAll(".time-tick"), (label) => label.getAttribute("x"));
    const lines = Array.from(card.renderRoot.querySelectorAll(".vertical-grid"), (line) => line.getAttribute("x1"));
    expect(labels).toHaveLength(3);
    expect(lines).toEqual(labels);
  });

  it("applies live changes to the time axis, grid and tooltip without a new hass state", async () => {
    // jsdom 26 lacks PointerEvent. This test interacts with the chart by keyboard.
    vi.stubGlobal("PointerEvent", MouseEvent);
    const card = await mountCard(60);
    const root = card.renderRoot;
    card.setConfig({ ...base, time_format: "24h", time_label_interval: 15, show_vertical_grid: true });
    await card.updateComplete;
    const labels = Array.from(root.querySelectorAll(".time-tick"));
    expect(labels.map((label) => label.textContent)).toEqual(["00:00", "00:15", "00:30", "00:45", "01:00"]);
    const lines = Array.from(root.querySelectorAll(".vertical-grid"));
    expect(lines.map((line) => line.getAttribute("x1"))).toEqual(labels.map((label) => label.getAttribute("x")));
    expect(lines.every((line) => line.getAttribute("x1") === line.getAttribute("x2"))).toBe(true);

    root.querySelector("svg")!.dispatchEvent(new KeyboardEvent("keydown", { key: "Home" }));
    await card.updateComplete;
    expect(root.querySelector(".tooltip")?.textContent).toContain("00:00–01:00");

    card.setConfig({ ...base, time_format: "12h", time_label_interval: 15 });
    await card.updateComplete;
    const clock = new Intl.DateTimeFormat("en-US", {
      hour: "2-digit", minute: "2-digit", hourCycle: "h12", timeZone: "Europe/Amsterdam",
    });
    expect(root.querySelector(".time-tick")?.textContent).toBe(clock.format(start));
    expect(root.querySelector(".tooltip")?.textContent).toContain(clock.format(start + 3600000));
    expect(root.querySelectorAll(".vertical-grid")).toHaveLength(0);
    expect(root.querySelectorAll(".time-tick")).toHaveLength(5);
  });

  it("makes room for a larger unit above the top precipitation value and restores the original viewBox", async () => {
    const card = await mountCard(60);
    const chart = card.renderRoot.querySelector<SVGSVGElement>(".chart")!;
    const unit = chart.querySelector<SVGTextElement>(".axis")!;
    const highest = chart.querySelector<SVGTextElement>(".highest-tick")!;
    // SVG getBBox returns local coordinates, independently of an element's transform.
    unit.getBBox = () => new DOMRect(5, -4, 45, 19);
    highest.getBBox = () => new DOMRect(21, 5, 20, 19);
    card.setConfig({ ...base, time_format: "24h" });
    await card.updateComplete;
    expect(unit.getAttribute("transform")).toBe("translate(0 -12)");
    expect(chart.getAttribute("viewBox")).toBe("0 -17 600 237");

    unit.getBBox = () => new DOMRect(5, 4, 23, 10);
    highest.getBBox = () => new DOMRect(30, 12, 11, 11);
    card.setConfig(base);
    await card.updateComplete;
    expect(unit.hasAttribute("transform")).toBe(false);
    expect(chart.getAttribute("viewBox")).toBe("0 0 600 220");
  });

  it("keeps five-minute gridlines on a three-hour chart while thinning dense labels", async () => {
    const card = await mountCard(180, { ...base, time_label_interval: 5, show_vertical_grid: true });
    const grid = Array.from(card.renderRoot.querySelectorAll(".vertical-grid"), (line) => line.getAttribute("x1"));
    const labels = visibleTimeLabels(card).map((label) => label.getAttribute("x"));
    expect(new Set(grid).size).toBe(37);
    expect(labels.length).toBeGreaterThan(3);
    expect(labels.length).toBeLessThan(grid.length);
    expect(labels.every((position) => grid.includes(position))).toBe(true);
  });

  it("fits enlarged AM/PM labels using their SVG text widths and keeps both endpoints", async () => {
    let resizeLabel: () => void;
    vi.stubGlobal("ResizeObserver", class {
      constructor(private callback: () => void) {}
      observe() { resizeLabel = this.callback; }
      disconnect() {}
    });
    const config: RadarConfig = { ...base, time_format: "12h", time_label_interval: 5, show_vertical_grid: true };
    const card = await mountCard(120, config);
    const labels = Array.from(card.renderRoot.querySelectorAll<SVGTextElement>("text.time-tick"));

    // jsdom has no font layout. Supply the widths a browser would measure on each label.
    let textWidth = 40;
    for (const label of labels) label.getComputedTextLength = () => textWidth;
    resizeLabel!();
    const normalCount = visibleTimeLabels(card).length;

    textWidth = 70;
    resizeLabel!();
    const enlarged = visibleTimeLabels(card);
    expect(enlarged.length).toBeLessThan(normalCount);
    expect(enlarged.map((label) => labels.indexOf(label))).toEqual([0, 6, 12, 18, 24]);
    expect(card.renderRoot.querySelectorAll(".vertical-grid")).toHaveLength(25);

    let previousEnd = -Infinity;
    for (const label of enlarged) {
      const x = Number(label.getAttribute("x")) + Number(label.getAttribute("dx"));
      const anchor = label.getAttribute("text-anchor");
      const left = x - (anchor === "middle" ? textWidth / 2 : anchor === "end" ? textWidth : 0);
      expect(left).toBeGreaterThan(previousEnd);
      previousEnd = left + textWidth;
    }
  });
});

describe("visual editor", () => {
  it("shows legacy defaults in either language and leaves them implicit when editing a title", async () => {
    const editor = new NeerslagRadarCardEditor();
    editor.setConfig(base);
    editor.hass = makeHass(60);
    document.body.append(editor);
    await editor.updateComplete;
    const root = editor.renderRoot;
    expect(root.querySelector<HTMLSelectElement>("#time_format")?.value).toBe("auto");
    expect(root.querySelector<HTMLSelectElement>("#time_label_interval")?.value).toBe("");
    expect(root.querySelector<HTMLInputElement>("#show_vertical_grid")?.checked).toBe(false);
    expect(root.querySelector('label[for="time_format"]')?.textContent).toBe("Time format");

    editor.hass = { ...editor.hass, locale: { language: "nl-NL" } };
    await editor.updateComplete;
    expect(root.querySelector('label[for="time_format"]')?.textContent).toBe("Tijdnotatie");

    const onChange = vi.fn();
    editor.addEventListener("config-changed", onChange);
    const title = root.querySelector<HTMLInputElement>("#title")!;
    title.value = "Regen";
    title.dispatchEvent(new Event("input"));
    expect(onChange.mock.calls[0][0].detail.config).toEqual({ ...base, title: "Regen" });
  });

  it("round-trips saved options and preserves card_mod when changing and clearing fields", async () => {
    const card_mod = { style: "ha-card { --neerslag-radar-tick-font-size: 13px; }" };
    const saved = { ...base, card_mod, title: "Buiten", time_format: "24h" as const, time_label_interval: 10 as const, show_vertical_grid: true };
    const editor = new NeerslagRadarCardEditor();
    editor.setConfig(saved);
    document.body.append(editor);
    await editor.updateComplete;
    const root = editor.renderRoot;
    const format = root.querySelector<HTMLSelectElement>("#time_format")!;
    const interval = root.querySelector<HTMLSelectElement>("#time_label_interval")!;
    const grid = root.querySelector<HTMLInputElement>("#show_vertical_grid")!;
    expect([format.value, interval.value, grid.checked]).toEqual(["24h", "10", true]);

    const changes: RadarConfig[] = [];
    editor.addEventListener("config-changed", (event) => changes.push((event as CustomEvent).detail.config));
    interval.value = "15";
    interval.dispatchEvent(new Event("change"));
    expect(changes.at(-1)).toEqual({ ...saved, time_label_interval: 15 });
    interval.value = "";
    interval.dispatchEvent(new Event("change"));
    grid.click();
    format.value = "auto";
    format.dispatchEvent(new Event("change"));
    expect(changes.at(-1)).toEqual({ ...base, card_mod, title: "Buiten", time_format: "auto", show_vertical_grid: false });
    expect(saved.time_label_interval).toBe(10);
  });
});
