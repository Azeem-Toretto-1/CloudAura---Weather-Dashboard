import { updateWeatherTheme } from "./weatherTheme.js";
import { getUnit } from "./storage.js";

const el = (id) => document.getElementById(id);

const iconUrl = (icon) => `https://openweathermap.org/img/wn/${icon}@2x.png`;

const updateBackground = (weather) => {
  weather = weather.toLowerCase();

  document.body.classList.remove(
    "clear",
    "clouds",
    "rain",
    "drizzle",
    "thunderstorm",
    "snow",
    "mist",
    "fog",
    "haze",
    "smoke",
  );

  document.body.classList.add(weather);

  const root = document.documentElement;

  const accent = {
    clear: "#f59e0b",
    clouds: "#64748b",
    rain: "#3b82f6",
    drizzle: "#0ea5e9",
    thunderstorm: "#8b5cf6",
    snow: "#06b6d4",
    mist: "#94a3b8",
    fog: "#94a3b8",
    haze: "#94a3b8",
    smoke: "#94a3b8",
  };

  root.style.setProperty("--accent", accent[weather] || "#3b82f6");
};

const mpsToKmph = (mps) => (mps * 3.6).toFixed(1);

const animate = (...ids) => {
  ids.forEach((id) => {
    const element = el(id);

    if (!element) {
      console.error(`Animation element "${id}" not found`);
      return;
    }

    element.classList.remove("fade-in");

    void element.offsetWidth;

    element.classList.add("fade-in");
  });
};

const unixToTime = (unix) =>
  new Date(unix * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

const unixToDay = (unix) =>
  new Date(unix * 1000).toLocaleDateString([], { weekday: "short" });

export const renderWeather = (data) => {
  updateBackground(data.weather[0].main);
  const weatherCard = document.querySelector(".current-weather");

  weatherCard.style.animation = "none";

  void weatherCard.offsetWidth;

  weatherCard.style.animation = "fadeUp .6s ease";

  const icon = el("weatherIcon");

  icon.style.animation = "none";

  void icon.offsetWidth;

  icon.style.animation = "weatherFloat 3s ease-in-out infinite";

  icon.src = iconUrl(data.weather[0].icon);
  el("weatherIcon").alt = data.weather[0].description;
  animateTemperature(Math.round(data.main.temp));
  el("city").textContent = `${data.name}, ${data.sys.country}`;
  el("description").textContent = data.weather[0].description;
  el("currentDate").textContent = new Date().toLocaleDateString([], {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  animateValue("humidity", data.main.humidity, "%");

  animateValue("wind", Math.round(mpsToKmph(data.wind.speed)), " km/h");

  animateValue(
    "feelsLike",
    Math.round(data.main.feels_like),
    `°${getUnit() === "metric" ? "C" : "F"}`,
  );

  animateValue("pressure", data.main.pressure, " hPa");

  el("visibility").textContent = `${(data.visibility / 1000).toFixed(1)} km`;
  el("cloudness").textContent = `${data.clouds.all}%`;
  el("sunrise").textContent = `${unixToTime(data.sys.sunrise)}`;
  el("sunset").textContent = `${unixToTime(data.sys.sunset)}`;
  animate(
    "weatherIcon",
    "temperature",
    "city",
    "currentDate",
    "description",
    "humidity",
    "wind",
    "feelsLike",
    "pressure",
    "visibility",
    "cloudness",
    "sunrise",
    "sunset",
  );

  const now = Math.floor(Date.now() / 1000);

  const isNight = now < data.sys.sunrise || now > data.sys.sunset;

  updateWeatherTheme(isNight ? "night" : data.weather[0].main);
};

const animateTemperature = (target) => {
  const temp = el("temperature");

  let current = 0;

  const increment = target / 35;

  const update = () => {
    current += increment;

    if (current < target) {
      temp.textContent = `${Math.round(current)}°${getUnit() === "metric" ? "C" : "F"}`;

      requestAnimationFrame(update);
    } else {
      temp.textContent = `${target}°${getUnit() === "metric" ? "C" : "F"}`;
    }
  };

  update();
};

const animateValue = (id, target, suffix = "") => {
  const element = el(id);

  if (!element) {
    console.error(`Element with id "${id}" not found`);
    return;
  }

  let current = 0;

  const increment = target / 40;

  const update = () => {
    current += increment;

    if (current < target) {
      element.textContent = `${Math.round(current)}${suffix}`;

      requestAnimationFrame(update);
    } else {
      element.textContent = `${target}${suffix}`;
    }
  };

  update();
};

export const renderError = (message) => {
  el("errorMessage").textContent = message;

  el("error").classList.add("show");

  const progress = document.querySelector(".error-progress");

  progress.style.animation = "none";

  void progress.offsetWidth;

  progress.style.animation = "errorProgress 2s linear forwards";

  setTimeout(() => {
    el("error").classList.remove("show");
    progress.style.animation = "";
  }, 2000);
};

const getDailyEntries = (list) => {
  const seen = new Set();

  return list
    .filter((entry) => {
      const day = unixToDay(entry.dt);

      if (seen.has(day)) return false;

      seen.add(day);
      return true;
    })
    .slice(0, 5);
};

export const renderForecast = (data) => {
  const daily = getDailyEntries(data.list);

  el("forecastGrid").innerHTML = daily
    .map(
      (entry, index) => `
  <div class="Highlight-card" style="animation-delay:${index * 0.12}s">
  <img class="forecast-icon" src="${iconUrl(entry.weather[0].icon)}"
  alt="entry.weather[0].description">
  <h4>${unixToDay(entry.dt)}</h4>
  <p>${Math.round(entry.main.temp_max)}°</p>
  <p>${Math.round(entry.main.temp_min)}°</p>
  </div>
  `,
    )
    .join("");
  el("forecastGrid").classList.remove("fade-in");

  void el("forecastGrid").offsetWidth;

  el("forecastGrid").classList.add("fade-in");
};
