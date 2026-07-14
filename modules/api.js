import { getUnit } from "./storage.js";

const apiKey = "36d6f41616f8ce718c364333bb179c17";
const base = "https://api.openweathermap.org/data/2.5";

const buildUrl = (endpoint, city) => {
  return `${base}/${endpoint}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=${getUnit()}`;
};

const request = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status}: ${res.statusText}`);
  return res.json();
};

const fetchWeather = (city) => request(buildUrl("weather", city));
const fetchForecast = (city) => request(buildUrl("forecast", city));

export const fetchAll = (city) => {
  return Promise.all([fetchWeather(city), fetchForecast(city)]);
};
