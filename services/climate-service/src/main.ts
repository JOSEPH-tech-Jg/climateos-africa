import { serve } from "@climateos/server-kit";
import { ForecastService } from "./forecast.service";
import { DroughtService } from "./drought.service";
import { FloodService } from "./flood.service";
import { WeatherService } from "./weather.service";
import { RiskService } from "./risk.service";

const forecast = new ForecastService();
const drought = new DroughtService();
const flood = new FloodService();
const weather = new WeatherService();
const risk = new RiskService();

serve("climate-service", Number(process.env.PORT ?? 8001), {
  "GET /forecast": () => forecast.outlook(),
  "GET /drought": () => drought.assess(),
  "GET /flood": () => flood.assess(),
  "GET /weather": () => weather.latest(),
  "POST /risk": ({ body }) => risk.score(body as { rainfallMm: number; soilMoisture: number; temperatureC: number }),
});
