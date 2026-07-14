import {
  createSunEffect,
  createRainEffect,
  createCloudEffect,
  createSnowEffect,
  createNightEffect,
} from "./weatherEffects.js";

export const updateWeatherTheme = (weatherMain) => {
  document.body.classList.remove("sunny", "cloudy", "rainy", "snowy", "night");

  if (weatherMain === "night") {
    document.body.classList.add("night");
    createNightEffect();
    return;
  }

  switch (weatherMain.toLowerCase()) {
    case "clear":
      document.body.classList.add("sunny");
      createSunEffect();
      break;

    case "clouds":
      document.body.classList.add("cloudy");
      createCloudEffect();
      break;

    case "rain":
    case "drizzle":
    case "thunderstorm":
      document.body.classList.add("rainy");
      createCloudEffect();
      createRainEffect();
      break;

    case "snow":
      document.body.classList.add("snowy");
      createSnowEffect();
      break;

    default:
      document.body.classList.add("night");
      createNightEffect();
  }
};
