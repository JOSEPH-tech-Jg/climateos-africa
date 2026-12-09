import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

const COUNTY_COORDS: Record<string, { lat: number; lng: number }> = {
  nairobi: { lat: -1.2921, lng: 36.8219 },
  kiambu: { lat: -1.1714, lng: 36.8356 },
  nakuru: { lat: -0.3031, lng: 36.08 },
  kisumu: { lat: -0.0917, lng: 34.768 },
  machakos: { lat: -1.5177, lng: 37.2634 },
  meru: { lat: 0.0463, lng: 37.6559 },
  "uasin gishu": { lat: 0.5143, lng: 35.2698 },
  turkana: { lat: 3.3122, lng: 35.5658 },
  "tana river": { lat: -1.5, lng: 39.5 },
  nanyuki: { lat: 0.0167, lng: 37.0731 },
};

export interface HistoricalDay {
  date: string;
  rainfallMm: number;
  tempMaxC: number;
}

export interface HistoricalWeather {
  source: "open-meteo-archive" | "unavailable";
  county: string;
  generatedAt: string;
  days: HistoricalDay[];
  note?: string;
}

export interface WeatherForecast {
  source: "open-meteo" | "synthetic";
  county: string;
  generatedAt: string;
  current: {
    tempC: number;
    rainfallMm: number;
    humidityPct: number;
    windKph: number;
    soilMoisturePct: number;
  };
  daily: Array<{
    date: string;
    rainfallMm: number;
    tempMaxC: number;
    tempMinC: number;
    precipitationProbability: number;
  }>;
  advisory: { en: string; sw: string };
}

@Injectable()
export class WeatherService {
  private readonly logger = new Logger(WeatherService.name);
  private readonly cache = new Map<string, { at: number; value: WeatherForecast }>();
  private readonly historyCache = new Map<
    string,
    { at: number; value: HistoricalWeather }
  >();

  constructor(private readonly prisma: PrismaService) {}

  private coords(county: string) {
    return (
      COUNTY_COORDS[county.trim().toLowerCase()] ?? {
        lat: -1.2921,
        lng: 36.8219,
      }
    );
  }

  async getForecast(county = "Nairobi", tenantId?: string): Promise<WeatherForecast> {
    const key = county.trim().toLowerCase();
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.at < 15 * 60 * 1000) return cached.value;

    let forecast: WeatherForecast;
    try {
      forecast = await this.fetchOpenMeteo(county);
    } catch (error) {
      this.logger.warn(
        `Live weather unavailable for ${county}; using synthetic fallback`,
      );
      forecast = this.synthetic(county);
    }

    this.cache.set(key, { at: Date.now(), value: forecast });

    if (tenantId) {
      await this.prisma.weatherSnapshot
        .create({
          data: {
            tenantId,
            county,
            source: forecast.source,
            payload: forecast as unknown as object,
          },
        })
        .catch(() => undefined);
    }
    return forecast;
  }

  /**
   * Historical daily rainfall and maximum temperature from the Open-Meteo
   * archive. This is a real, timestamped archive feed (no API key). It is used
   * only for climatology and observed-window checks; callers must mark any
   * derived outlook as unvalidated.
   */
  async getHistoricalDaily(
    county = "Nairobi",
    years = 5,
  ): Promise<HistoricalWeather> {
    const key = `${county.trim().toLowerCase()}:${Math.max(1, Math.min(10, years))}`;
    const cached = this.historyCache.get(key);
    if (cached && Date.now() - cached.at < 6 * 60 * 60 * 1000) {
      return cached.value;
    }
    try {
      const value = await this.fetchArchive(county, years);
      this.historyCache.set(key, { at: Date.now(), value });
      return value;
    } catch (error) {
      this.logger.warn(
        `Historical weather unavailable for ${county}: ${String(error)}`,
      );
      return {
        source: "unavailable",
        county,
        generatedAt: new Date().toISOString(),
        days: [],
        note:
          "The historical archive could not be reached. No climatology or observed-window claim is produced.",
      };
    }
  }

  private async fetchArchive(
    county: string,
    years: number,
  ): Promise<HistoricalWeather> {
    const { lat, lng } = this.coords(county);
    const end = new Date();
    end.setUTCDate(end.getUTCDate() - 1);
    const start = new Date(end);
    start.setUTCFullYear(start.getUTCFullYear() - Math.max(1, Math.min(10, years)));

    const url = new URL("https://archive-api.open-meteo.com/v1/archive");
    url.searchParams.set("latitude", String(lat));
    url.searchParams.set("longitude", String(lng));
    url.searchParams.set("start_date", start.toISOString().slice(0, 10));
    url.searchParams.set("end_date", end.toISOString().slice(0, 10));
    url.searchParams.set("daily", "precipitation_sum,temperature_2m_max");
    url.searchParams.set("timezone", "Africa/Nairobi");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12_000);
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!response.ok) throw new Error(`open-meteo archive ${response.status}`);
    const data = (await response.json()) as any;
    const days = (data.daily?.time ?? []).map((date: string, index: number) => ({
      date,
      rainfallMm: Number(data.daily.precipitation_sum?.[index] ?? 0),
      tempMaxC: Number(data.daily.temperature_2m_max?.[index] ?? 0),
    }));
    if (!days.length) throw new Error("open-meteo archive returned no days");

    return {
      source: "open-meteo-archive",
      county,
      generatedAt: new Date().toISOString(),
      days,
    };
  }

  private async fetchOpenMeteo(county: string): Promise<WeatherForecast> {
    const { lat, lng } = this.coords(county);
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.searchParams.set("latitude", String(lat));
    url.searchParams.set("longitude", String(lng));
    url.searchParams.set(
      "current",
      "temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m",
    );
    url.searchParams.set(
      "daily",
      "precipitation_sum,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    );
    url.searchParams.set(
      "hourly",
      "soil_moisture_0_to_7cm",
    );
    url.searchParams.set("timezone", "Africa/Nairobi");
    url.searchParams.set("forecast_days", "16");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!response.ok) throw new Error(`open-meteo ${response.status}`);
    const data = (await response.json()) as any;

    const soil = Array.isArray(data.hourly?.soil_moisture_0_to_7cm)
      ? Number(data.hourly.soil_moisture_0_to_7cm[0] ?? 0.35)
      : 0.35;
    const daily = (data.daily?.time ?? []).map((date: string, index: number) => ({
      date,
      rainfallMm: Number(data.daily.precipitation_sum?.[index] ?? 0),
      tempMaxC: Number(data.daily.temperature_2m_max?.[index] ?? 0),
      tempMinC: Number(data.daily.temperature_2m_min?.[index] ?? 0),
      precipitationProbability: Number(
        data.daily.precipitation_probability_max?.[index] ?? 0,
      ),
    }));

    const current = {
      tempC: Number(data.current?.temperature_2m ?? 0),
      rainfallMm: Number(data.current?.precipitation ?? 0),
      humidityPct: Number(data.current?.relative_humidity_2m ?? 0),
      windKph: Number(data.current?.wind_speed_10m ?? 0),
      soilMoisturePct: Math.round(Math.min(1, Math.max(0, soil)) * 100),
    };

    return {
      source: "open-meteo",
      county,
      generatedAt: new Date().toISOString(),
      current,
      daily,
      advisory: this.advisory(current, daily),
    };
  }

  private synthetic(county: string): WeatherForecast {
    const day = new Date();
    const seed = [...county].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const wave = Math.sin((day.getUTCDate() + seed) / 2);
    const current = {
      tempC: Math.round(24 + wave * 5),
      rainfallMm: Math.max(0, Math.round(6 - wave * 6)),
      humidityPct: Math.round(55 + wave * 15),
      windKph: Math.round(11 + Math.abs(wave) * 6),
      soilMoisturePct: Math.round(48 + wave * 12),
    };
    const daily = Array.from({ length: 10 }, (_, index) => {
      const date = new Date(day.getTime() + index * 86_400_000);
      const value = Math.max(0, Math.round(14 - index * 1.2 + wave * 6));
      return {
        date: date.toISOString().slice(0, 10),
        rainfallMm: value,
        tempMaxC: Math.round(24 + wave * 4),
        tempMinC: Math.round(14 + wave * 3),
        precipitationProbability: Math.min(95, value * 6),
      };
    });
    return {
      source: "synthetic",
      county,
      generatedAt: new Date().toISOString(),
      current,
      daily,
      advisory: this.advisory(current, daily),
    };
  }

  private advisory(
    current: WeatherForecast["current"],
    daily: WeatherForecast["daily"],
  ): { en: string; sw: string } {
    const rainNext = daily
      .slice(0, 5)
      .reduce((sum, entry) => sum + entry.rainfallMm, 0);
    if (current.soilMoisturePct < 35) {
      return {
        en: `Soil moisture is low at ${current.soilMoisturePct}%. Irrigate early in the morning and mulch to keep the soil cool.`,
        sw: `Unabichi wa udongo uko chini kwa ${current.soilMoisturePct}%. Mwagilia maji asubuhi na mapema na weka matandazo kulinda udongo.`,
      };
    }
    if (rainNext < 5) {
      return {
        en: `Only ${Math.round(rainNext)} mm of rain is expected in the next five days. Protect seedlings and delay fertilizer until the soil is moist.`,
        sw: `Mvua ya takriban ${Math.round(rainNext)} mm inatarajiwa katika siku tano zijazo. Linda miche na usubiri udongo unyevu kabla ya mbolea.`,
      };
    }
    if (rainNext > 60) {
      return {
        en: `Heavy rain (${Math.round(rainNext)} mm in five days) is likely. Clear drainage channels and move livestock to higher ground.`,
        sw: `Mvua kubwa (${Math.round(rainNext)} mm kwa siku tano) inatarajiwa. Safisha mifereji ya maji na hamishia mifugo mahali pa juu.`,
      };
    }
    return {
      en: `Conditions are workable. About ${Math.round(rainNext)} mm of rain is expected in five days; keep the planting window open.`,
      sw: `Hali ni nzuri kwa kazi. Takriban ${Math.round(rainNext)} mm ya mvua inatarajiwa kwa siku tano; endelea na msimu wa kupanda.`,
    };
  }
}
