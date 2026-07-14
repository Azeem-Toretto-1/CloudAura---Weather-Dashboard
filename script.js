import { fetchAll } from "./modules/api.js";

import { renderWeather, renderError, renderForecast } from "./modules/ui.js";

import {
  saveCity,
  getCity,
  saveUnit,
  getUnit,
} from "./modules/storage.js";

const introLoader = document.getElementById("introLoader");
const loadingText = document.getElementById("loadingText");

const loadingMessages = ["Preparing your weather experience..."];

let loadingInterval;

function showIntroLoader() {
  let index = 0;

  loadingText.textContent = loadingMessages[index];

  clearInterval(loadingInterval);

  loadingInterval = setInterval(() => {
    index = (index + 1) % loadingMessages.length;

    loadingText.style.opacity = "0";

    setTimeout(() => {
      loadingText.textContent = loadingMessages[index];
      loadingText.style.opacity = "1";
    }, 250);
  }, 900);
}

function hideIntroLoader() {
  clearInterval(loadingInterval);

  setTimeout(() => {
    introLoader.style.display = "none";
  }, 3000);
}

const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");
const unitButtons = document.querySelectorAll(".unit-btn");

let currentUnit = getUnit();
let currentCity = "";
let currentWeatherData = null;

const updateUnitButton = () => {
  unitButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.unit === currentUnit);
  });
};

const loadWeather = async (city) => {
  showIntroLoader();

  searchBtn.disabled = true;

  searchBtn.innerHTML = `
<i class="fa-solid fa-spinner fa-spin"></i>
`;
  try {
    const [weatherData, forecastData] = await fetchAll(city);

    currentWeatherData = weatherData;

    renderWeather(weatherData);
    renderForecast(forecastData);
    hideIntroLoader();

    currentCity = weatherData.name;

    searchBtn.disabled = false;

    searchBtn.innerHTML = `
<i class="fa-solid fa-magnifying-glass"></i>
`;

    saveCity(city);
  } catch (err) {
    renderError("City not found. Try again");
    searchBtn.disabled = false;

    searchBtn.innerHTML = `
<i class="fa-solid fa-magnifying-glass"></i>
`;
    console.log(err);
  }
};

const handleSearch = async () => {
  const city = searchInput.value.trim();
  if (!city) return;

  searchBtn.disabled = true;
  searchBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

  await loadWeather(city);

  searchBtn.disabled = false;
  searchBtn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i>';

  searchInput.value = "";
};

searchBtn.addEventListener("click", handleSearch);

unitButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedUnit = button.dataset.unit;

    if (selectedUnit === currentUnit) return;

    currentUnit = selectedUnit;

    saveUnit(currentUnit);

    updateUnitButton();

    if (currentCity) {
      loadWeather(currentCity);
    }
  });
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});

const init = () => {
  updateUnitButton();

  const lastCity = getCity() ?? "Karachi";

  searchInput.value = lastCity;

  loadWeather(lastCity);
};

init();

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("introLoader").classList.add("hide");
  }, 2500);
});
