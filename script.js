const apiKey = "a19797914aa747ff3ce113b6eddceefa"; 

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weatherCard");
const tempText = document.getElementById("tempText");
const cityName = document.getElementById("cityName");
const descText = document.getElementById("descText");
const errorMsg = document.getElementById("errorMsg");

searchBtn.addEventListener("click", getWeather);
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") getWeather();
});

function getWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    errorMsg.textContent = "Por favor, digite o nome de uma cidade.";
    weatherCard.style.display = "none";
    return;
  }

  errorMsg.textContent = "Buscando...";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

  fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error("Cidade não encontrada.");
      return res.json();
    })
    .then((data) => {
      const temp = data.main.temp.toFixed(1);
      const desc = data.weather[0].description;
      const nome = `${data.name}, ${data.sys.country}`;

      tempText.textContent = `${temp}°C`;
      cityName.textContent = nome;
      descText.textContent = desc;
      errorMsg.textContent = "";
      weatherCard.style.display = "flex";
    })
    .catch((err) => {
      errorMsg.textContent = err.message;
      weatherCard.style.display = "none";
    });
}
