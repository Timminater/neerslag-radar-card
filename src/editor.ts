import { LitElement, css, html } from "lit";
import { collectLocations } from "./data";
import { t } from "./i18n";
import { TIME_FORMATS, TIME_LABEL_INTERVALS, type HomeAssistant, type RadarConfig, type TimeFormat } from "./types";

export class NeerslagRadarCardEditor extends LitElement {
  static properties = { hass: { attribute: false }, _config: { state: true } };
  declare hass?: HomeAssistant;
  private declare _config?: RadarConfig;

  static styles = css`
    :host { display: block; padding: 16px; }
    .field { display: grid; gap: 6px; margin: 0 0 16px; }
    label { font-weight: 500; }
    select, input { font: inherit; border: 1px solid var(--divider-color); border-radius: 4px; padding: 9px; color: var(--primary-text-color); background: var(--card-background-color); }
    .checkbox { display: flex; align-items: center; gap: 8px; }
  `;

  setConfig(config: RadarConfig): void { this._config = { ...config }; }

  private changed<K extends Exclude<keyof RadarConfig, "type">>(key: K, value: RadarConfig[K]): void {
    const config: RadarConfig = { ...this._config, type: "custom:neerslag-radar-card" };
    if (value === undefined) delete config[key];
    else config[key] = value;
    this._config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  render() {
    const language = this.hass?.locale?.language ?? this.hass?.config.language;
    const locations = this.hass ? collectLocations(this.hass) : [];
    const selected = this._config?.location_id ?? (locations.length === 1 ? locations[0].id : "");
    return html`
      <div class="field">
        <label for="location">${t(language, "location")}</label>
        <select id="location" @change=${(event: Event) => this.changed("location_id", (event.target as HTMLSelectElement).value)}>
          ${locations.length !== 1 ? html`<option value="" disabled .selected=${!selected}>${t(language, "chooseLocation")}</option>` : null}
          ${locations.map((location) => html`<option value=${location.id} .selected=${location.id === selected}>${location.name}</option>`)}
        </select>
      </div>
      <div class="field">
        <label for="title">${t(language, "title")}</label>
        <input id="title" .value=${this._config?.title ?? ""} placeholder=${t(language, "titlePlaceholder")}
          @input=${(event: Event) => this.changed("title", (event.target as HTMLInputElement).value)}>
      </div>
      <div class="field">
        <label for="time_format">${t(language, "timeFormat")}</label>
        <select id="time_format" @change=${(event: Event) => this.changed("time_format", (event.target as HTMLSelectElement).value as TimeFormat)}>
          ${TIME_FORMATS.map((format) => html`<option value=${format} .selected=${format === (this._config?.time_format ?? "auto")}>${t(language, format)}</option>`)}
        </select>
      </div>
      <div class="field">
        <label for="time_label_interval">${t(language, "timeLabelInterval")}</label>
        <select id="time_label_interval" @change=${(event: Event) => {
          const minutes = Number((event.target as HTMLSelectElement).value);
          this.changed("time_label_interval", TIME_LABEL_INTERVALS.find((interval) => interval === minutes));
        }}>
          <option value="" .selected=${this._config?.time_label_interval === undefined}>${t(language, "defaultTimeLabels")}</option>
          ${TIME_LABEL_INTERVALS.map((minutes) => html`<option value=${minutes} .selected=${minutes === this._config?.time_label_interval}>${minutes} ${t(language, "minutes")}</option>`)}
        </select>
      </div>
      <label class="checkbox" for="show_vertical_grid">
        <input type="checkbox" id="show_vertical_grid" .checked=${this._config?.show_vertical_grid ?? false}
          @change=${(event: Event) => this.changed("show_vertical_grid", (event.target as HTMLInputElement).checked)}>
        ${t(language, "showVerticalGrid")}
      </label>`;
  }
}

if (!customElements.get("neerslag-radar-card-editor")) {
  customElements.define("neerslag-radar-card-editor", NeerslagRadarCardEditor);
}
