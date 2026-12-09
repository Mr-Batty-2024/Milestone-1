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

  // 6. Circuit traces + glowing pulse lights along paths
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
  let traces = [];
  let pulses = [];

  function buildCircuitTraces() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const grid = 64;
    const cols = Math.max(4, Math.floor(width / grid));
    const rows = Math.max(4, Math.floor(height / grid));
    traces = [];

    const pathCount = Math.max(10, Math.min(24, Math.floor((cols * rows) / 14)));

    for (let p = 0; p < pathCount; p++) {
      let c = (p * 3 + 1) % cols;
      let r = (p * 5 + 2) % rows;
      const points = [{ x: c * grid, y: r * grid }];
      const segments = 4 + (p % 4);

      for (let s = 0; s < segments; s++) {
        const dir = (p + s) % 4;
        const stepLen = 1 + ((p + s * 2) % 3);

        if (dir === 0) c = Math.min(cols, c + stepLen);
        else if (dir === 1) r = Math.min(rows, r + stepLen);
        else if (dir === 2) c = Math.max(0, c - stepLen);
        else r = Math.max(0, r - stepLen);

        const nextPt = { x: c * grid, y: r * grid };
        const prevPt = points[points.length - 1];
        if (nextPt.x !== prevPt.x || nextPt.y !== prevPt.y) {
          points.push(nextPt);
        }
      }

      if (points.length >= 2) {
        traces.push(points);
      }
    }

    pulses = traces.flatMap((pts, traceIdx) => {
      const countForTrace = traceIdx % 2 === 0 ? 2 : 1;
      return Array.from({ length: countForTrace }, (_, k) => ({
        traceIdx,
        segIdx: 0,
        t: ((traceIdx * 0.23 + k * 0.5) % 1),
        speed: 0.018 + ((traceIdx + k) % 4) * 0.006,
        reverse: k === 1
      }));
    });
  }

  buildCircuitTraces();
  window.addEventListener("resize", buildCircuitTraces);

  function getPointAtProgress(pts, segIdx, t, reverse) {
    const ordered = reverse ? [...pts].reverse() : pts;
    const safeSeg = Math.min(segIdx, ordered.length - 2);
    const a = ordered[safeSeg];
    const b = ordered[safeSeg + 1];
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t
    };
  }

  function animateCircuits() {
    ctx.clearRect(0, 0, width, height);

    if (!prefersReducedMotion && pointerState.scrollBoost > 0.01) {
      pointerState.scrollBoost *= 0.93;
    }

    const speedBoost = prefersReducedMotion
      ? 1
      : 1 + pointerState.scrollBoost * 0.9 + (pointerState.active ? 0.25 : 0);

    ctx.save();
    ctx.shadowColor = "#00f0ff";
    ctx.shadowBlur = 10;

    // Draw circuit traces and terminal pads
    for (let i = 0; i < traces.length; i++) {
      const pts = traces[i];
      let nearPointer = false;

      if (pointerState.active && pointerState.x !== null && pointerState.y !== null) {
        for (const pt of pts) {
          if (Math.hypot(pt.x - pointerState.x, pt.y - pointerState.y) < 160) {
            nearPointer = true;
            break;
          }
        }
      }

      ctx.strokeStyle = nearPointer
        ? "rgba(0, 240, 255, 0.55)"
        : "rgba(0, 240, 255, 0.22)";
      ctx.lineWidth = nearPointer ? 2 : 1.35;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let idx = 1; idx < pts.length; idx++) {
        ctx.lineTo(pts[idx].x, pts[idx].y);
      }
      ctx.stroke();

      // Draw node pads at bends/endpoints
      for (let idx = 0; idx < pts.length; idx++) {
        const pt = pts[idx];
        ctx.fillStyle = "rgba(0, 240, 255, 0.65)";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, idx === 0 || idx === pts.length - 1 ? 3 : 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Move and draw glowing pulse lights along the circuit segments
    for (const pulse of pulses) {
      const pts = traces[pulse.traceIdx];
      if (!pts || pts.length < 2) continue;

      const totalSegs = pts.length - 1;
      if (!prefersReducedMotion) {
        pulse.t += pulse.speed * speedBoost;
        while (pulse.t >= 1) {
          pulse.t -= 1;
          pulse.segIdx = (pulse.segIdx + 1) % totalSegs;
        }
      }

      const pos = getPointAtProgress(pts, pulse.segIdx, pulse.t, pulse.reverse);

      ctx.shadowBlur = 16;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 3.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(0, 240, 255, 0.95)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 6.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 10;
    }

    ctx.restore();

    if (!prefersReducedMotion) {
      window.requestAnimationFrame(animateCircuits);
    }
  }

  animateCircuits();
});
