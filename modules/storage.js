const keys = {
  city: "weather_city",
  unit: "weather_unit",
};

export const saveCity = (city) => localStorage.setItem(keys.city, city);
export const getCity = () => localStorage.getItem(keys.city);

export const saveUnit = (unit) => localStorage.setItem(keys.unit, unit);

export const getUnit = () => localStorage.getItem(keys.unit) || "metric";
