const API_KEY = "a98b0cbde7a9a0b2f485727434652167";

const bigCities = [
  "Mumbai","Delhi","Bangalore","Chennai","Kolkata",
  "Hyderabad","Pune","Ahmedabad","Jaipur","Surat",
  "London","Paris","Tokyo","New York","Dubai"
];

const mainCard = document.getElementById("mainCard");
const cityCards = document.getElementById("cityCards");

/* Weather Emoji */
function getEmoji(condition) {
  if (condition.includes("Clear")) return "☀️";
  if (condition.includes("Cloud")) return "☁️";
  if (condition.includes("Rain")) return "🌧️";
  if (condition.includes("Thunder")) return "⛈️";
  if (condition.includes("Snow")) return "❄️";
  return "🌫️";
}

/* ================= THEME CONTROLLER ================= */
function setTheme(weather, temp) {
  const root = document.documentElement;

  if (weather === "Clear" && temp >= 30) {
    root.style.setProperty("--bg-gradient",
      "linear-gradient(135deg, #ffecd2, #fcb69f)");
  } else if (weather === "Clear") {
    root.style.setProperty("--bg-gradient",
      "linear-gradient(135deg, #fefcea, #f1da36)");
  } else if (weather === "Clouds") {
    root.style.setProperty("--bg-gradient",
      "linear-gradient(135deg, #d7d2cc, #304352)");
  } else if (weather === "Rain" || weather === "Thunderstorm") {
    root.style.setProperty("--bg-gradient",
      "linear-gradient(135deg, #4b6cb7, #182848)");
  } else if (weather === "Snow" || temp < 10) {
    root.style.setProperty("--bg-gradient",
      "linear-gradient(135deg, #e0eafc, #cfdef3)");
  } else {
    root.style.setProperty("--bg-gradient",
      "linear-gradient(135deg, #74ebd5, #9face6)");
  }
}

/* Fetch Weather */
async function fetchWeather(city) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  return res.json();
}

/* Save Search History */
function saveCity(city) {
  let history = JSON.parse(localStorage.getItem("cities")) || [];
  if (!history.includes(city)) {
    history.push(city);
    localStorage.setItem("cities", JSON.stringify(history));
  }
}

/* Main Search */
async function getMainCityWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return;

  const data = await fetchWeather(city);
  const emoji = getEmoji(data.weather[0].main);

  saveCity(data.name);
  setTheme(data.weather[0].main, data.main.temp);

  mainCard.innerHTML = `
    <h2>${emoji} ${data.name}</h2>
    <h1>${data.main.temp}°C</h1>
    <p>${data.weather[0].description}</p>

    <div class="details">
      <p>🌡 Feels Like: ${data.main.feels_like}°C</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🔺 Max: ${data.main.temp_max}°C</p>
      <p>🔻 Min: ${data.main.temp_min}°C</p>
      <p>🌬 Wind: ${data.wind.speed} m/s</p>
      <p>📈 Pressure: ${data.main.pressure} hPa</p>
      <p>👀 Visibility: ${data.visibility / 1000} km</p>
      <p>☁️ Sky: ${data.weather[0].main}</p>
    </div>
  `;
}

/* Load City Cards */
async function loadAllCities() {
  for (let city of bigCities) {
    const data = await fetchWeather(city);
    const emoji = getEmoji(data.weather[0].main);

    const card = document.createElement("div");
    card.className = "city-card";
    card.setAttribute("data-weather", data.weather[0].main);

    card.innerHTML = `
      <h3>${emoji} ${data.name}</h3>
      <h2>${data.main.temp}°C</h2>
      <p>${data.weather[0].main}</p>
    `;

    cityCards.appendChild(card);
  }
}

/* Filters */
function filterCities(type) {
  document.querySelectorAll(".city-card").forEach(card => {
    const w = card.getAttribute("data-weather");
    card.style.display = type === "all" || w === type ? "block" : "none";
  });
}

/* History */
function openHistory() {
  window.location.href = "history.html";
}

loadAllCities();
