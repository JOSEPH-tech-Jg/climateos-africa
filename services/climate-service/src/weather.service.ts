import { weather } from "@climateos/utilities";

export class WeatherService {
  latest() {
    return weather;
  }
}
