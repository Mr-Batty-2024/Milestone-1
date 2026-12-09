document.addEventListener('DOMContentLoaded', () => {

  const statusToggleBtn = document.querySelector('#status-toggle-btn');
  const statusReadout = document.querySelector('#status-readout');

  if (statusToggleBtn && statusReadout) {
    const statuses = [
      'Portfolio Showcase Ready',
      'Open to Front-End & Accessibility Work',
      'Building Interactive Web Projects'
    ];
    let statusIndex = 0;

    statusToggleBtn.addEventListener('click', () => {
      statusIndex = (statusIndex + 1) % statuses.length;
      statusReadout.textContent = statuses[statusIndex];
    });
  }

const accentColorInput = document.querySelector('#accent-color-input');
const styleTargetBox = document.querySelector('#style-target-box');

if (accentColorInput && styleTargetBox) {
  accentColorInput.addEventListener('input', () => {
    const value = accentColorInput.value.trim();

    if (!value) {
      styleTargetBox.classList.remove('highlight');
      styleTargetBox.style.border = '';
      styleTargetBox.style.borderColor = '';
      styleTargetBox.style.backgroundColor = '';
      styleTargetBox.style.color = '';
      return;
    }

    if (value.toLowerCase() === 'highlight') {
      styleTargetBox.classList.add('highlight');
      styleTargetBox.style.border = '2px solid #00f0ff';
      styleTargetBox.style.backgroundColor = '#00f0ff';
      styleTargetBox.style.color = '#071017';
      return;
    }

    styleTargetBox.classList.remove('highlight');
    styleTargetBox.style.backgroundColor = '';
    styleTargetBox.style.color = '';
    styleTargetBox.style.border = `2px solid ${value}`;
    styleTargetBox.style.borderColor = value;
  });
}

  const dynamicListForm = document.querySelector('#dynamic-list-form');
  const newItemInput = document.querySelector('#new-item-input');
  const dynamicItemList = document.querySelector('#dynamic-item-list');

  if (dynamicListForm && newItemInput && dynamicItemList) {
    dynamicListForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const text = newItemInput.value.trim();
      if (!text) return;

      const listItem = document.createElement('li');
      const textSpan = document.createElement('span');
      textSpan.textContent = text;

      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.textContent = 'Remove';
      removeButton.setAttribute('aria-label', `Remove ${text}`);

      removeButton.addEventListener('click', () => {
        listItem.remove();
      });

      listItem.append(textSpan, ' ', removeButton);
      dynamicItemList.appendChild(listItem);

      newItemInput.value = '';
      newItemInput.focus();
    });
  }

  const contactForm = document.querySelector('.contact-form');
  const userName = document.querySelector('#user-name');
  const userEmail = document.querySelector('#user-email');
  const userMessage = document.querySelector('#user-message');
  const formError = document.querySelector('#form-error');

  function validateContactForm() {
    if (!contactForm || !userName || !userEmail || !userMessage || !formError) {
      return false;
    }

    const errors = [];

    if (!userName.value.trim()) {
      errors.push('Please enter your name.');
      userName.setAttribute('aria-invalid', 'true');
    } else {
      userName.removeAttribute('aria-invalid');
    }

    const emailValue = userEmail.value.trim();
    if (!emailValue || !emailValue.includes('@')) {
      errors.push('Please enter a valid email address.');
      userEmail.setAttribute('aria-invalid', 'true');
    } else {
      userEmail.removeAttribute('aria-invalid');
    }

    if (!userMessage.value.trim()) {
      errors.push('Please enter a message.');
      userMessage.setAttribute('aria-invalid', 'true');
    } else {
      userMessage.removeAttribute('aria-invalid');
    }

    if (errors.length > 0) {
      formError.textContent = errors.join(' ');
      formError.style.display = 'block';
      return false;
    }

    formError.textContent = '';
    formError.style.display = 'none';
    return true;
  }

  if (contactForm) {
    [userName, userEmail, userMessage].forEach((input) => {
      if (input) {
        input.addEventListener('input', () => {
          if (formError && formError.style.display === 'block') {
            validateContactForm();
          }
        });
      }
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (validateContactForm()) {
        formError.textContent = '';
        formError.style.display = 'none';
        contactForm.reset();
      }
    });
  }

  const githubProfile = document.querySelector('#github-profile');

  async function loadGitHubProfile() {
    if (!githubProfile) return;

    try {
      const response = await fetch('https://api.github.com/users/Mr-Batty-2024');
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }

      const data = await response.json();
      githubProfile.textContent = '';

      const nameHeading = document.createElement('h3');
      nameHeading.textContent = data.name || data.login;

      const bioText = document.createElement('p');
      bioText.textContent = data.bio || 'Developer building accessible web applications.';

      const statsText = document.createElement('p');
      statsText.textContent = `Public repositories: ${data.public_repos} · Followers: ${data.followers}`;

      const profileLink = document.createElement('a');
      profileLink.href = data.html_url;
      profileLink.target = '_blank';
      profileLink.rel = 'noopener noreferrer';
      profileLink.textContent = 'Visit GitHub Profile';

      githubProfile.append(nameHeading, bioText, statsText, profileLink);
    } catch (error) {
      githubProfile.textContent = '';
      const errorParagraph = document.createElement('p');
      errorParagraph.textContent = 'Could not load GitHub profile information right now.';
      githubProfile.appendChild(errorParagraph);
    }
  }

loadGitHubProfile();
});
const bgCanvas = document.getElementById("bg-canvas");
if (bgCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = bgCanvas.getContext("2d");
  let width = (bgCanvas.width = window.innerWidth);
  let height = (bgCanvas.height = window.innerHeight);

  let nodes = [];
  let wires = [];
  let pulses = [];

  function buildNetwork() {
    const count = width < 600 ? 14 : 24;
    const maxConn = width < 600 ? 160 : 210;

    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2.2
    }));

    wires = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (dist < maxConn) {
          wires.push({ a: nodes[i], b: nodes[j] });
        }
      }
    }

    const pulseCount = width < 600 ? 10 : 18;
    pulses = Array.from({ length: pulseCount || 1 }, () => ({
      wireIndex: Math.floor(Math.random() * Math.max(wires.length, 1)),
      t: Math.random(),
      speed: 0.004 + Math.random() * 0.006
    }));
  }

  buildNetwork();

  window.addEventListener("resize", () => {
    width = bgCanvas.width = window.innerWidth;
    height = bgCanvas.height = window.innerHeight;
    buildNetwork();
  });

  function animateNetworkPulses() {
    ctx.clearRect(0, 0, width, height);

    // Draw subtle network wires
    ctx.save();
    ctx.strokeStyle = "rgba(0, 240, 255, 0.13)";
    ctx.lineWidth = 1;
    for (const w of wires) {
      ctx.beginPath();
      ctx.moveTo(w.a.x, w.a.y);
      ctx.lineTo(w.b.x, w.b.y);
      ctx.stroke();
    }

    // Draw network nodes
    ctx.fillStyle = "rgba(0, 240, 255, 0.45)";
    for (const n of nodes) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw glowing data packets traveling along wires
    if (wires.length > 0) {
      ctx.shadowColor = "#00f0ff";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "rgba(160, 252, 255, 0.95)";

      for (const p of pulses) {
        p.t += p.speed;
        if (p.t > 1) {
          p.t = 0;
          p.wireIndex = Math.floor(Math.random() * wires.length);
        }

        const wire = wires[p.wireIndex];
        const x = wire.a.x + (wire.b.x - wire.a.x) * p.t;
        const y = wire.a.y + (wire.b.y - wire.a.y) * p.t;

        ctx.beginPath();
        ctx.arc(x, y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
    requestAnimationFrame(animateNetworkPulses);
  }

  animateNetworkPulses();
}
const weatherReadout = document.querySelector("#weather-readout");
const refreshWeatherBtn = document.querySelector("#refresh-weather-btn");

function describeWeatherCode(code) {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Fog";
  if (code <= 57) return "Drizzle";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Rain showers";
  if (code <= 99) return "Thunderstorm";
  return "Changing conditions";
}

async function fetchWeatherByCoords(lat, lon, sourceLabel) {
  if (!weatherReadout) return;

  weatherReadout.textContent = "Fetching live local temperature...";

  try {
    const endpoint =
      `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}` +
      `&longitude=${encodeURIComponent(lon)}` +
      `&current=temperature_2m,apparent_temperature,weather_code` +
      `&temperature_unit=fahrenheit`;

    const res = await fetch(endpoint);
    if (!res.ok) throw new Error("Weather fetch failed");

    const data = await res.json();
    const tempF = Math.round(data.current.temperature_2m);
    const feelsLikeF = Math.round(data.current.apparent_temperature);
    const condition = describeWeatherCode(data.current.weather_code);

    weatherReadout.textContent =
      `${sourceLabel}: ${tempF}°F (feels like ${feelsLikeF}°F) — ${condition}`;
  } catch (error) {
    weatherReadout.textContent =
      "Unable to load live weather right now. Please try again.";
  }
}

function requestViewerWeather() {
  if (!weatherReadout) return;

  if (!("geolocation" in navigator)) {
    fetchWeatherByCoords(39.0837, -84.5086, "Covington, KY (Default Location)");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      fetchWeatherByCoords(latitude, longitude, "Your Location");
    },
    () => {
      // Fallback when location access is denied or times out
      fetchWeatherByCoords(39.0837, -84.5086, "Covington, KY (Location Not Shared)");
    },
    {
      enableHighAccuracy: false,
      timeout: 7000,
      maximumAge: 300000
    }
  );
}

if (weatherReadout) {
  requestViewerWeather();
}

if (refreshWeatherBtn) {
  refreshWeatherBtn.addEventListener("click", requestViewerWeather);
}
