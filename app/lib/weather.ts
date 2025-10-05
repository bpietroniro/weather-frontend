const BASE_URL = "http://localhost:8000/weather";

// TODO return type
export const fetchCurrentWeather = async (lat: number, lon: number) => {
  const response = await fetch(`${BASE_URL}?lat=${lat}&lon=${lon}`);
  return response.json();
};
