export interface ForecastPoint {
  datetime: string;
  interval_minutes: number;
  precipitation: number;
  precipitation_intensity: number;
  probability?: number;
  uncertainty?: number;
  source?: string;
}

export const TIME_FORMATS = ["auto", "12h", "24h"] as const;
export type TimeFormat = (typeof TIME_FORMATS)[number];
export const TIME_LABEL_INTERVALS = [5, 10, 15, 30, 60] as const;
export type TimeLabelInterval = (typeof TIME_LABEL_INTERVALS)[number];

export interface RadarConfig {
  type: "custom:neerslag-radar-card";
  location_id?: string;
  title?: string;
  time_format?: TimeFormat;
  time_label_interval?: TimeLabelInterval;
  show_vertical_grid?: boolean;
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  config: { time_zone?: string; language?: string };
  locale?: { language?: string };
}

export interface ParsedPoint extends ForecastPoint {
  start: number;
  end: number;
  middle: number;
}

export interface ProviderForecast {
  entityId: string;
  provider: string;
  locationId: string;
  locationName: string;
  points: ParsedPoint[];
  unavailable: boolean;
}

export interface LocationForecast {
  id: string;
  name: string;
  providers: ProviderForecast[];
}

export interface ChartRange {
  start: number;
  end: number;
  maxY: number;
}

export interface TooltipItem {
  provider: string;
  point: ParsedPoint;
  unavailable: boolean;
}
