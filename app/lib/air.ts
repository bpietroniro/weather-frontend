const BASE_URL = "http://localhost:8000/air";

export const fetchCurrentAirQuality = async (lat: number, lon: number) => {
  const response = await fetch(`${BASE_URL}?lat=${lat}&lon=${lon}`);
  return response.json();
};
