const LEVELS = [
  [50, "Good", "#2e9e4f", "A good day to be outside."],
  [100, "Moderate", "#d6b000", "Fine for most. If you are unusually sensitive, take it easier."],
  [150, "Unhealthy for sensitive groups", "#e8730c", "Children, older adults and people with heart or lung disease should cut back on hard outdoor activity."],
  [200, "Unhealthy", "#d32f2f", "Everyone should cut back on hard outdoor activity. Sensitive groups should avoid it."],
  [300, "Very unhealthy", "#7b1fa2", "Avoid hard outdoor activity. Sensitive groups should stay indoors."],
  [Infinity, "Hazardous", "#6d1b2b", "Stay indoors with windows closed if you can."],
];

function describe(aqi) {
  const [, label, color, advice] = LEVELS.find(([limit]) => aqi <= limit);
  return { label, color, advice };
}

function dailyMax(times, values) {
  const days = {};
  times.forEach((time, i) => {
    if (values[i] === null) return;
    const day = time.slice(0, 10);
    days[day] = Math.max(days[day] ?? 0, values[i]);
  });
  return Object.entries(days);
}

if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  let latest = 0;

  async function getJSON(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("The data service is unavailable. Try again shortly.");
    return response.json();
  }

  async function run(findPlace) {
    const request = ++latest;
    $("status").textContent = "Loading…";
    $("result").hidden = true;
    try {
      const { name, latitude, longitude } = await findPlace();
      const query = new URLSearchParams({
        latitude, longitude, current: "us_aqi,pm2_5", hourly: "us_aqi",
        forecast_days: 5, timezone: "auto",
      });
      const data = await getJSON(`https://air-quality-api.open-meteo.com/v1/air-quality?${query}`);
      if (request !== latest) return;
      const { us_aqi, pm2_5 } = data.current;
      if (us_aqi === null) throw new Error("No reading for that place.");
      const level = describe(us_aqi);
      $("place").textContent = name;
      $("aqi").textContent = us_aqi;
      $("label").textContent = level.label;
      $("advice").textContent = level.advice;
      $("pm").textContent = `US AQI. PM2.5: ${pm2_5} µg/m³`;
      $("card").style.setProperty("--level", level.color);
      $("forecast").replaceChildren(...dailyMax(data.hourly.time, data.hourly.us_aqi).map(([day, max]) => {
        const item = document.createElement("li");
        const date = new Date(`${day}T12:00`).toLocaleDateString("en", { weekday: "short", month: "short", day: "numeric" });
        item.textContent = `${date}: ${max}, ${describe(max).label}`;
        item.style.setProperty("--level", describe(max).color);
        return item;
      }));
      $("result").hidden = false;
      $("status").textContent = "";
    } catch (error) {
      if (request === latest) $("status").textContent = error.message;
    }
  }

  $("search").addEventListener("submit", (event) => {
    event.preventDefault();
    run(async () => {
      const query = new URLSearchParams({ name: $("city").value.trim(), count: 1 });
      const data = await getJSON(`https://geocoding-api.open-meteo.com/v1/search?${query}`);
      if (!data.results) throw new Error("City not found. Try another spelling.");
      const place = data.results[0];
      return { ...place, name: [place.name, place.admin1, place.country].filter(Boolean).join(", ") };
    });
  });

  $("locate").addEventListener("click", () => {
    run(() => new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => resolve({ name: "Your location", latitude: coords.latitude, longitude: coords.longitude }),
        () => reject(new Error("Couldn't get your location. Search by city instead.")),
        { timeout: 10000 },
      );
    }));
  });
} else {
  module.exports = { describe, dailyMax };
}
