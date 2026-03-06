// Mile High Forecast — Denver, CO
// Uses Open-Meteo (no API key required)

const API_URL =
  'https://api.open-meteo.com/v1/forecast' +
  '?latitude=39.7392&longitude=-104.9903' +
  '&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max' +
  '&temperature_unit=fahrenheit' +
  '&windspeed_unit=mph' +
  '&precipitation_unit=inch' +
  '&timezone=America%2FDenver' +
  '&forecast_days=7';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// WMO Weather Codes → emoji + description
function weatherInfo(code) {
  const map = {
    0:  { icon: '☀️',  desc: 'Clear sky' },
    1:  { icon: '🌤️', desc: 'Mainly clear' },
    2:  { icon: '⛅',  desc: 'Partly cloudy' },
    3:  { icon: '☁️',  desc: 'Overcast' },
    45: { icon: '🌫️', desc: 'Foggy' },
    48: { icon: '🌫️', desc: 'Icy fog' },
    51: { icon: '🌦️', desc: 'Light drizzle' },
    53: { icon: '🌦️', desc: 'Drizzle' },
    55: { icon: '🌧️', desc: 'Heavy drizzle' },
    61: { icon: '🌧️', desc: 'Light rain' },
    63: { icon: '🌧️', desc: 'Rain' },
    65: { icon: '🌧️', desc: 'Heavy rain' },
    66: { icon: '🌨️', desc: 'Freezing rain' },
    67: { icon: '🌨️', desc: 'Heavy freezing rain' },
    71: { icon: '❄️',  desc: 'Light snow' },
    73: { icon: '❄️',  desc: 'Snowfall' },
    75: { icon: '❄️',  desc: 'Heavy snow' },
    77: { icon: '🌨️', desc: 'Snow grains' },
    80: { icon: '🌦️', desc: 'Light showers' },
    81: { icon: '🌧️', desc: 'Showers' },
    82: { icon: '⛈️', desc: 'Heavy showers' },
    85: { icon: '🌨️', desc: 'Snow showers' },
    86: { icon: '🌨️', desc: 'Heavy snow showers' },
    95: { icon: '⛈️', desc: 'Thunderstorm' },
    96: { icon: '⛈️', desc: 'T-storm w/ hail' },
    99: { icon: '⛈️', desc: 'T-storm, heavy hail' },
  };
  return map[code] || { icon: '🌡️', desc: 'Unknown' };
}

function round(n) { return Math.round(n); }

function buildCard(dateStr, code, maxF, minF, isToday) {
  const date = new Date(dateStr + 'T12:00:00'); // noon local avoids TZ edge cases
  const dayName = isToday ? 'Today' : SHORT_DAYS[date.getDay()];
  const { icon, desc } = weatherInfo(code);

  const card = document.createElement('div');
  card.className = 'card' + (isToday ? ' today' : '');
  card.innerHTML = `
    <div class="card-day">${dayName}</div>
    <div class="card-icon">${icon}</div>
    <div class="card-desc">${desc}</div>
    <div class="card-temps">
      <span class="temp-high">${round(maxF)}°</span>
      <span class="temp-low">${round(minF)}°</span>
    </div>
  `;
  return card;
}

async function loadForecast() {
  const loadingEl  = document.getElementById('loading');
  const errorEl    = document.getElementById('error');
  const forecastEl = document.getElementById('forecast');

  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const { time, weathercode, temperature_2m_max, temperature_2m_min } = data.daily;

    forecastEl.innerHTML = '';
    time.forEach((dateStr, i) => {
      const card = buildCard(
        dateStr,
        weathercode[i],
        temperature_2m_max[i],
        temperature_2m_min[i],
        i === 0
      );
      forecastEl.appendChild(card);
    });

    loadingEl.classList.add('hidden');
    forecastEl.classList.remove('hidden');
  } catch (err) {
    console.error('Forecast error:', err);
    loadingEl.classList.add('hidden');
    errorEl.classList.remove('hidden');
  }
}

loadForecast();
