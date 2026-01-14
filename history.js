const historyList = document.getElementById("historyList");

const cities = JSON.parse(localStorage.getItem("cities")) || [];

if (cities.length === 0) {
  historyList.innerHTML =
    "<p style='text-align:center'>No search history available</p>";
}

cities.forEach(city => {
  const card = document.createElement("div");

  /* 🔥 USE SAME CARD CLASS AS WEATHER PAGE */
  card.className = "city-card";

  card.innerHTML = `
    <h3>📍 ${city}</h3>
    <p>Tap to view weather</p>
  `;

  card.onclick = () => {
    localStorage.setItem("selectedCity", city);
    window.location.href = "index.html";
  };

  historyList.appendChild(card);
});

/* Back Button */
function goBack() {
  window.location.href = "index.html";
}
