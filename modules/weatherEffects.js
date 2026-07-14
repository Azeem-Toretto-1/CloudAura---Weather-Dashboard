const effects = document.querySelector("#weatherEffects");

if (!effects) {
  console.warn("#weatherEffects not found");
}

export const clearEffects = () => {
  if (!effects) return;
  effects.innerHTML = "";
};

export const createRainEffect = () => {
  clearEffects();

  for (let i = 0; i < 120; i++) {
    const drop = document.createElement("span");

    drop.className = "rain-drop";

    drop.style.left = `${Math.random() * 100}%`;

    drop.style.height = `${18 + Math.random() * 25}px`;

    drop.style.width = `${1 + Math.random() * 2}px`;

    drop.style.animationDelay = `${Math.random() * 2}s`;

    drop.style.animationDuration = `${0.45 + Math.random() * 0.45}s`;

    drop.style.opacity = `${0.35 + Math.random() * 0.65}`;

    const angle = 10 + Math.random() * 12;

    drop.style.transform = `rotate(${angle}deg)`;

    drop.style.filter = `blur(${Math.random() * 0.6}px)`;

    drop.style.zIndex = Math.random() > 0.5 ? "-2" : "-3";

    effects.appendChild(drop);
  }
};

export const createCloudEffect = () => {
  clearEffects();

  for (let i = 0; i < 8; i++) {
    const cloud = document.createElement("div");

    cloud.className = "cloud";

    cloud.style.top = `${5 + Math.random() * 35}%`;
    cloud.style.left = `-${20 + Math.random() * 30}%`;

    cloud.style.animationDuration = `${45 + Math.random() * 25}s`;
    cloud.style.animationDelay = `-${Math.random() * 40}s`;

    const scale = 0.7 + Math.random() * 1.1;

    cloud.style.transform = `scale(${scale})`;

    cloud.style.filter = `blur(${Math.random() * 2}px)`;

    cloud.style.opacity = `${0.35 + Math.random() * 0.35}`;

    cloud.style.zIndex = Math.random() > 0.5 ? "-2" : "-3";

    effects.appendChild(cloud);
  }
};

export const createSnowEffect = () => {
  clearEffects();

  for (let i = 0; i < 120; i++) {
    const snow = document.createElement("div");

    snow.className = "snowflake";

    const size = 3 + Math.random() * 8;

    snow.style.width = `${size}px`;
    snow.style.height = `${size}px`;

    snow.style.left = `${Math.random() * 100}%`;

    snow.style.animationDelay = `${Math.random() * 8}s`;
    snow.style.animationDuration = `${6 + Math.random() * 6}s`;

    snow.style.animationTimingFunction = "linear";

    snow.style.opacity = `${0.5 + Math.random() * 0.5}`;

    effects.appendChild(snow);
  }
};

export const createNightEffect = () => {
  clearEffects();

  for (let i = 0; i < 120; i++) {
    const star = document.createElement("div");

    star.className = "star";

    const size = 1 + Math.random() * 3;

    star.style.width = `${size}px`;
    star.style.height = `${size}px`;

    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;

    star.style.animationDelay = `${Math.random() * 5}s`;

    star.style.setProperty("--speed", `${Math.random() * 4}s`);

    effects.appendChild(star);
  }

  const moon = document.createElement("div");

  moon.className = "moon";

  effects.appendChild(moon);
};

export const createSunEffect = () => {
  clearEffects();

  for (let i = 0; i < 25; i++) {
    const particle = document.createElement("div");

    particle.className = "sun-particle";

    const size = 4 + Math.random() * 10;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${70 + Math.random() * 40}%`;

    particle.style.animationDuration = `${8 + Math.random() * 8}s`;
    particle.style.animationDelay = `-${Math.random() * 12}s`;

    effects.appendChild(particle);
  }
};
