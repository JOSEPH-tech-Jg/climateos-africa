import { weather, type WeatherObservation } from "@climateos/utilities";

export interface RawStationRow {
  station: string;
  county: string;
  country: WeatherObservation["country"];
  observedAt: string;
  temp: number;
  rain: number;
  humidity: number;
  wind: number;
  moisture: number;
}

export function normalizeWeather(row: RawStationRow): WeatherObservation {
  return {
    id: row.station + ":" + row.observedAt,
    county: row.county,
    country: row.country,
    observedAt: row.observedAt,
    tempC: row.temp,
    rainfallMm: row.rain,
    humidityPct: row.humidity,
    windKph: row.wind,
    soilMoisturePct: row.moisture,
  };
}

export function ingestStations(rows: RawStationRow[] = []): WeatherObservation[] {
  const seeded = weather.map((item) => item);
  return [...seeded, ...rows.map(normalizeWeather)];
}
