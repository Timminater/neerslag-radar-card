# Neerslag Radar Card

[![CI](https://github.com/timminaters/neerslag-radar-card/actions/workflows/ci.yml/badge.svg)](https://github.com/timminaters/neerslag-radar-card/actions/workflows/ci.yml)

Een compacte, toegankelijke Home Assistant-kaart die lokale neerslagverwachtingen van meerdere aanbieders naast elkaar zet. De kaart gebruikt uitsluitend de forecast-attributen van je sensoren; er zijn geen externe grafiekbibliotheken, CDN's of netwerkverzoeken in de kaart.

## Installeren (HACS)

1. Open **HACS** in Home Assistant.
2. Open rechtsboven het menu en kies **Custom repositories**.
3. Voeg `https://github.com/Timminater/neerslag-radar-card` toe met categorie **Dashboard**.
4. Zoek naar **Neerslag Radar Card** en installeer deze.
5. Herlaad de browser (of vernieuw de dashboard-resources wanneer HACS daarom vraagt).
6. Voeg de kaart toe via de visuele kaartkiezer. Bij één gevonden locatie wordt die automatisch gekozen; bij meerdere locaties kies je er één.

De HACS-release installeert `dist/neerslag-radar-card.js` als een JavaScript-module. Handmatig installeren kan door dit bestand naar `/config/www/` te kopiëren, het als module-resource toe te voegen en de browser te herladen.

## Configuratie

```yaml
type: custom:neerslag-radar-card
location_id: utrecht-centre
title: Neerslag in Utrecht # optioneel
```

De visuele editor toont de beschikbare locaties. Bij één locatie mag je `location_id` weglaten. Bij meerdere locaties kies je welke verwachting de kaart toont.

### Tijdnotatie en verticale rasterlijnen

In de visuele editor en in YAML kun je dezelfde drie grafiekopties instellen. Een bestaande kaart houdt standaard de drie tijdlabels (begin, midden en einde), de tijdnotatie van de ingestelde taal en alleen horizontale rasterlijnen.

| YAML-optie | Waarden | Werking |
| --- | --- | --- |
| `time_format` | `auto` (standaard), `"12h"`, `"24h"` | Bepaalt de kloknotatie op de tijdas én in de tooltip. De tijdzone blijft die van Home Assistant. |
| `time_label_interval` | `5`, `10`, `15`, `30` of `60` minuten | Plaatst markeringen op vaste kloktijden. Laat de optie weg voor de drie standaardlabels. |
| `show_vertical_grid` | `true` of `false` (standaard) | Tekent een verticale lijn bij elke tijdmarkering. Werkt ook met de drie standaardlabels. |

Voorbeeld met een 24-uursklok en kwartierlijnen:

```yaml
type: custom:neerslag-radar-card
location_id: utrecht-centre
time_format: "24h"
time_label_interval: 15
show_vertical_grid: true
```

Begint de verwachting om 14:07, dan staat de eerste kwartierlijn om 14:15, gevolgd door 14:30 en 14:45. Bij veel markeringen slaat de kaart tijdlabels over om ze leesbaar te houden. De verticale lijnen volgen het gekozen interval. Valt de hele verwachting tussen twee markeringen, dan zie je de begin- en eindtijd.

### Lettergrootte met card_mod

Onder `ha-card` kun je de SVG-tekst aanpassen met twee CSS-variabelen. `--neerslag-radar-tick-font-size` geldt voor de tijdlabels en de getallen op de neerslagas (standaard `10px`). `--neerslag-radar-axis-font-size` geldt voor de eenheid boven de neerslagas (standaard `9px`). De tekst schaalt mee met de SVG. Voeg bijvoorbeeld dit blok toe aan de kaart-YAML:

```yaml
card_mod:
  style: |
    ha-card {
      --neerslag-radar-tick-font-size: 13px;
      --neerslag-radar-axis-font-size: 11px;
    }
```

## Benodigd sensorcontract

De kaart doorzoekt automatisch alle `sensor.*`-entiteiten. Een sensor telt mee wanneer de attributen dit contract volgen:

```text
forecast_schema_version: 1
location_id: unieke-locatie-id
location_name: Leesbare locatienaam
provider: aanbieder-naam       # "global" wordt altijd uitgesloten
forecast:
  - datetime: 2026-07-23T12:00:00Z
    interval_minutes: 5
    precipitation: 0.12         # mm in dit interval
    precipitation_intensity: 1.44 # mm/u
    probability: 80              # optioneel
    uncertainty: 0.2             # optioneel
    source: radar                # optioneel
```

`datetime` is een UTC ISO-8601 starttijd. Punten mogen 5, 15 of andere positieve intervallen hebben. De kaart toont tijden in de locale taal en tijdzone van Home Assistant.

## Grafiekgedrag

- De horizontale as start bij het eerste nog geldige of overlappende interval en loopt tot de langste werkelijk beschikbare verwachting, met een maximum van drie uur.
- Elke aanbieder stopt op zijn eigen laatste datapunt; korte verwachtingen worden dus niet kunstmatig doorgetrokken.
- Waarden worden op het midden van hun interval getekend met een monotone vloeiende curve. Die kan niet negatief worden of boven lokale pieken doorschieten.
- Klik op een aanbieder in de legenda om de lijn tijdelijk te verbergen. Met toetsenbordfocus op de grafiek werken `←`, `→`, `Home` en `End` voor de tooltip.
- Een `unavailable` of `unknown` sensor met nog forecast-attributen blijft zichtbaar als een gedimde stippellijn met waarschuwing. Volledig verlopen data wordt niet getekend.

Kleuren kun je per dashboardthema overschrijven, bijvoorbeeld:

```yaml
card_mod:
  style: |
    ha-card {
      --neerslag-radar-buienradar: #1565c0;
      --neerslag-radar-buienalarm: #1976d2;
      --neerslag-radar-knmi: #42a5f5;
      --neerslag-radar-open-meteo: #64b5f6;
    }
```

De kaart volgt de standaard light/dark-themekleuren van Home Assistant en werkt in Sections-grid en masonry-lay-outs.

## Ontwikkelen

Vereist: Node.js 24 of nieuwer.

```sh
npm ci
npm run lint
npm test
npm run build
```

De bundel komt in `dist/neerslag-radar-card.js`. De regressietests controleren onder meer het sensorcontract, de grafiekgeometrie, de bestaande standaardweergave, kloknotatie en tijdzones, de uitlijning van rasterlijnen en het bewaren van YAML-instellingen in de visuele editor.

## English

**Neerslag Radar Card** is a compact, accessible Home Assistant card that compares local precipitation forecasts from multiple providers. It only reads sensor forecast attributes: no external chart runtime, CDN, or network request is used.

Add `https://github.com/Timminater/neerslag-radar-card` as a custom HACS repository in the **Dashboard** category, install it, reload your browser, then add the card from the visual card picker. If exactly one valid local location is found it is selected automatically; otherwise choose one in the editor.

```yaml
type: custom:neerslag-radar-card
location_id: utrecht-centre
title: Rain in Utrecht # optional
```

### Chart options

The visual editor and YAML support the following settings. Existing cards retain three time labels (start, midpoint and end), the locale's time format and horizontal grid lines.

| YAML option | Values | Effect |
| --- | --- | --- |
| `time_format` | `auto` (default), `"12h"`, `"24h"` | Sets the clock on both the time axis and the tooltip. Times use Home Assistant’s time zone. |
| `time_label_interval` | `5`, `10`, `15`, `30` or `60` minutes | Places ticks at clock-aligned intervals. Omit this option for the original three labels. |
| `show_vertical_grid` | `true` or `false` (default) | Draws a line at each time tick, including when using the original three labels. |

For example, to show quarter-hour grid lines and a 24-hour clock:

```yaml
type: custom:neerslag-radar-card
location_id: utrecht-centre
time_format: "24h"
time_label_interval: 15
show_vertical_grid: true
```

A forecast starting at 14:07 has quarter-hour ticks at 14:15, 14:30 and so on. When ticks are close together, the card skips some labels and keeps the grid lines. If the whole forecast falls between ticks, the card labels the start and end.

To change SVG text sizes with card_mod, add the block below to the card YAML. The tick size applies to both the times and the precipitation values (default `10px`). The axis size applies to the precipitation unit (default `9px`). Both scale with the SVG.

```yaml
card_mod:
  style: |
    ha-card {
      --neerslag-radar-tick-font-size: 13px;
      --neerslag-radar-axis-font-size: 11px;
    }
```

The card scans `sensor.*` entities whose attributes have `forecast_schema_version: 1`, `location_id`, `location_name`, `provider`, and `forecast`. Provider `global` is always ignored. A forecast point needs UTC ISO `datetime`, positive `interval_minutes`, `precipitation` (mm/interval), and `precipitation_intensity` (mm/h); `probability`, `uncertainty`, and `source` are optional.

Times use Home Assistant's configured language and time zone. The chart starts at the first active/overlapping interval and ends at the longest real forecast (up to three hours). Provider lines end at their own horizon. Click legend items to hide/show them; use arrow keys, Home, or End on the chart for the tooltip. Unavailable data remains as a subdued dashed line, while fully expired data is omitted.

For development, run `npm ci`, `npm run lint`, `npm test`, and `npm run build`. The HACS artifact is `dist/neerslag-radar-card.js`.

## License

MIT. See [LICENSE](LICENSE).
