document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // 1. Status toggle DOM interaction
  const statusToggleBtn = document.querySelector("#status-toggle-btn");
  const statusReadout = document.querySelector("#status-readout");

  if (statusToggleBtn && statusReadout) {
    const statuses = [
      "Portfolio Showcase Ready",
      "Open to Front-End & Accessibility Work",
      "Building Interactive Web Projects"
    ];
    let statusIndex = 0;

    statusToggleBtn.addEventListener("click", () => {
      statusIndex = (statusIndex + 1) % statuses.length;
      statusReadout.textContent = statuses[statusIndex];
    });
  }

  // 2. Live style preview input
  const accentColorInput = document.querySelector("#accent-color-input");
  const styleTargetBox = document.querySelector("#style-target-box");

  if (accentColorInput && styleTargetBox) {
    accentColorInput.addEventListener("input", () => {
      const value = accentColorInput.value.trim();

      if (!value) {
        styleTargetBox.classList.remove("highlight");
        styleTargetBox.style.border = "";
        styleTargetBox.style.borderColor = "";
        styleTargetBox.style.backgroundColor = "";
        styleTargetBox.style.color = "";
        return;
      }

      if (value.toLowerCase() === "highlight") {
        styleTargetBox.classList.add("highlight");
        styleTargetBox.style.border = "2px solid #00f0ff";
        styleTargetBox.style.backgroundColor = "rgba(0, 240, 255, 0.12)";
        styleTargetBox.style.color = "#ffffff";
        return;
      }

      styleTargetBox.classList.remove("highlight");
      styleTargetBox.style.border = "2px solid";
      styleTargetBox.style.borderColor = value;
    });
  }

  // 3. Dynamic list item addition (if present)
  const itemForm = document.querySelector("#item-form");
  const itemInput = document.querySelector("#item-input");
  const itemList = document.querySelector("#dynamic-item-list");

  if (itemForm && itemInput && itemList) {
    itemForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = itemInput.value.trim();
      if (!text) return;

      const li = document.createElement("li");
      li.textContent = text;
      itemList.appendChild(li);
      itemInput.value = "";
      itemInput.focus();
    });
  }

  // 4. Show / hide extra details (if present)
  const detailsBtn = document.querySelector("#show-more-btn");
  const detailsPanel = document.querySelector("#extra-details");

  if (detailsBtn && detailsPanel) {
    detailsBtn.addEventListener("click", () => {
      const isHidden = detailsPanel.hasAttribute("hidden");
      if (isHidden) {
        detailsPanel.removeAttribute("hidden");
        detailsBtn.setAttribute("aria-expanded", "true");
      } else {
        detailsPanel.setAttribute("hidden", "");
        detailsBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 5. Geolocation + Open-Meteo local weather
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
        fetchWeatherByCoords(
          position.coords.latitude,
          position.coords.longitude,
          "Your Location"
        );
      },
      () => {
        fetchWeatherByCoords(
          39.0837,
          -84.5086,
          "Covington, KY (Location Not Shared)"
        );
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

  // 6. High-activity #bg-canvas network wires & data pulses
  const canvas = document.querySelector("#bg-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const pointerState = {
    x: null,
    y: null,
    active: false,
    scrollBoost: 0
  };

  if (!prefersReducedMotion) {
    window.addEventListener("pointermove", (event) => {
      pointerState.x = event.clientX;
      pointerState.y = event.clientY;
      pointerState.active = true;
    });

    window.addEventListener("pointerleave", () => {
      pointerState.active = false;
      pointerState.x = null;
      pointerState.y = null;
    });

    window.addEventListener(
      "scroll",
      () => {
        pointerState.scrollBoost = 1;
      },
      { passive: true }
    );
  }

  let width = 0;
  let height = 0;
  let nodes = [];
  let pulses = [];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const nodeCount = Math.max(
      28,
      Math.min(72, Math.floor((width * height) / 18000))
    );

    nodes = Array.from({ length: nodeCount }, (_, idx) => {
      const angle = ((idx * 137.5) % 360) * (Math.PI / 180);
      const speedMag = 0.35 + (idx % 4) * 0.14;
      return {
        x: (idx * 211) % Math.max(width, 1),
        y: (idx * 157) % Math.max(height, 1),
        vx: Math.cos(angle) * speedMag,
        vy: Math.sin(angle) * speedMag,
        radius: 1.8 + (idx % 3) * 0.7
      };
    });

    const pulseCount = Math.max(
      14,
      Math.min(36, Math.floor(nodeCount * 0.65))
    );

    pulses = Array.from({ length: pulseCount }, (_, idx) => ({
      from: idx % nodes.length,
      to: (idx * 3 + 2) % nodes.length,
      t: (idx * 0.13) % 1,
      speed: 0.011 + (idx % 5) * 0.0045
    }));
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function animateNetworkPulses() {
    ctx.clearRect(0, 0, width, height);

    if (!prefersReducedMotion && pointerState.scrollBoost > 0.01) {
      pointerState.scrollBoost *= 0.93;
    }

    const motionBoost = prefersReducedMotion
      ? 1
      : 1 + pointerState.scrollBoost * 0.85 + (pointerState.active ? 0.25 : 0);

    ctx.save();
    ctx.shadowColor = "#00f0ff";
    ctx.shadowBlur = 12;

    const maxLinkDist = 210;

    // Update & draw nodes + network wires
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];

      if (!prefersReducedMotion) {
        a.x += a.vx * motionBoost;
        a.y += a.vy * motionBoost;

        if (
          pointerState.active &&
          pointerState.x !== null &&
          pointerState.y !== null
        ) {
          const dx = pointerState.x - a.x;
          const dy = pointerState.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 220) {
            a.x += (dx / dist) * 0.85;
            a.y += (dy / dist) * 0.85;
          }
        }

        if (a.x < 0) {
          a.x = 0;
          a.vx *= -1;
        } else if (a.x > width) {
          a.x = width;
          a.vx *= -1;
        }

        if (a.y < 0) {
          a.y = 0;
          a.vy *= -1;
        } else if (a.y > height) {
          a.y = height;
          a.vy *= -1;
        }
      }

      ctx.fillStyle = "rgba(0, 240, 255, 0.72)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < maxLinkDist) {
          const alpha = (1 - dist / maxLinkDist) * 0.34;
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Draw fast glowing data packets moving along node paths
    for (const p of pulses) {
      if (!prefersReducedMotion) {
        p.t += p.speed * motionBoost;
        if (p.t >= 1) {
          p.t = 0;
          p.from = p.to;
          p.to =
            (p.to + 2 + (Math.floor(p.speed * 1000) % Math.max(1, nodes.length - 1))) %
            nodes.length;
        }
      }

      const start = nodes[p.from];
      const end = nodes[p.to];
      if (!start || !end) continue;

      const px = start.x + (end.x - start.x) * p.t;
      const py = start.y + (end.y - start.y) * p.t;

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(px, py, 3.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(0, 240, 255, 0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();

    if (!prefersReducedMotion) {
      window.requestAnimationFrame(animateNetworkPulses);
    }
  }

  animateNetworkPulses();
});
