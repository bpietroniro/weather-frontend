export interface CurrentWeather {
  dt: EpochTimeStamp;
  sunrise: EpochTimeStamp;
  sunset: EpochTimeStamp;
  temp: number;
  feels_like: number;
  pressure: number;
  humidity: number;
  dew_point: number;
  uvi: number;
  clouds: number;
  visibility: number;
  wind_speed: number;
  wind_deg: number;
  wind_gust: number;
}
