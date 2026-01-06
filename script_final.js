
window.onload = function() {
  const lastCity = localStorage.getItem('lastCity');
  if (lastCity) {
    document.getElementById('cityInput').value = lastCity;
    getWeather();
  }
};

async function getWeather() {
  document.getElementById('loadingSpinner').style.display = 'block';
  const city = document.getElementById('cityInput').value.trim();
  localStorage.setItem('lastCity', city);
  const resultDiv = document.getElementById('weatherResult');

  if (!city) {
    resultDiv.innerHTML = "Please enter a city name.";
    document.getElementById('loadingSpinner').style.display = 'none';
    return;
  }

  try {
    const apiKey = '17cecc55d3a41b353dc8993432f32597'; // OpenWeatherMap API key
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();

    const { main, weather, wind, sys, name } = data;

    resultDiv.innerHTML = `
      <h3>${name}, ${sys.country}</h3>
      <p><strong>Temperature:</strong> ${main.temp} °C</p>
      <p><strong>Weather:</strong> ${weather[0].main} (${weather[0].description})</p>
      <p><strong>Humidity:</strong> ${main.humidity}%</p>
      <p><strong>Wind Speed:</strong> ${wind.speed} m/s</p>
    `;

    const condition = weather[0].main.toLowerCase();
    const body = document.body;

    if (condition.includes('clear') || condition.includes('sun')) {
      body.style.background = "linear-gradient(to right, #fceabb, #f8b500)";
    } else if (condition.includes('cloud')) {
      body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
    } else if (condition.includes('rain')) {
      body.style.background = "linear-gradient(to right, #485563, #29323c)";
    } else {
      body.style.background = "linear-gradient(to right, #74ebd5, #ACB6E5)";
    }

    // Weather-based effects
    document.getElementById("sunEffect").style.display = "none";
    document.getElementById("cloudEffect").style.display = "none";
    document.getElementById("rainEffect").style.display = "none";

    if (condition.includes("clear")) {
      document.getElementById("sunEffect").style.display = "block";
    } else if (condition.includes("cloud")) {
      document.getElementById("cloudEffect").style.display = "block";
    } else if (condition.includes("rain")) {
      document.getElementById("rainEffect").style.display = "block";
      const rainContainer = document.getElementById("rainEffect");
      rainContainer.innerHTML = '';
      for (let i = 0; i < 50; i++) {
        const drop = document.createElement("div");
        drop.className = "drop";
        drop.style.left = Math.random() * 100 + "vw";
        drop.style.animationDelay = Math.random() + "s";
        rainContainer.appendChild(drop);
      }
    }

  } catch (error) {
    resultDiv.innerHTML = `❌ Error: ${error.message}`;
  } finally {
    document.getElementById('loadingSpinner').style.display = 'none';
  }
}
