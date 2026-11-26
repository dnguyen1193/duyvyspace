(function () {
  const DEFAULT_TRIPS = window.TRIPS_DATA || [];
  const POSE_LIBRARY = window.POSE_LIBRARY || {};
  const GIFTS = window.GIFTS_DATA || [];
  const SONGS = window.SONGS_DATA || [];

  const appState = {
    route: "home",
    customTrips: [],
    activeTripId: DEFAULT_TRIPS[0]?.id || "singapore-2026",
    activeDayFilter: "all", // 'all' | dayNumber
    showOptionalStops: true,
    favoritePoses: [],
    poseModal: {
      open: false,
      placeKey: null,
      placeTitle: "",
      tips: [],
      category: "female",
      favoritesOnly: false
    },
    lightbox: {
      open: false,
      index: 0,
      frames: []
    },
    giftVoice: {
      envelopeOpen: false,
      segments: [],
      voiceAudio: null,
      bgAudio: null,
      bgEnabled: true,
      isPlaying: false
    }
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getAllTrips() {
    return [...DEFAULT_TRIPS, ...appState.customTrips];
  }

  function saveState() {
    window.DuyVySync?.persistState({
      customTrips: appState.customTrips,
      favoritePoses: appState.favoritePoses
    });
    const syncBadge = document.getElementById("syncBadge");
    if (syncBadge) {
      syncBadge.textContent = window.DuyVySync?.isCloudEnabled() ? "Cloud + Local Sync" : "Saved locally";
    }
  }

  // =========================================================
  // ROUTING & COUNTDOWN
  // =========================================================
  function setRoute(route) {
    const valid = ["home", "travel", "gift", "music"];
    const target = valid.includes(route) ? route : "home";
    appState.route = target;

    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${target}`);
    });
    document.querySelectorAll(".nav-link").forEach((el) => {
      el.classList.toggle("active", el.dataset.route === target);
    });
    if (window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateCountdowns() {
    const tripStart = new Date("2026-12-18T12:10:00+07:00");
    const tripEnd = new Date("2026-12-22T18:40:00+07:00");
    const now = new Date();

    let label = "Singapore · Dec 18–22, 2026";
    if (now < tripStart) {
      const days = Math.ceil((tripStart - now) / (1000 * 60 * 60 * 24));
      label = `${days} day${days === 1 ? "" : "s"} until Singapore (Dec 18)`;
    } else if (now <= tripEnd) {
      label = "We're in Singapore right now!";
    } else {
      label = "Singapore Memories · Dec 18–22, 2026";
    }

    const headerPill = document.getElementById("headerCountdown");
    const heroChip = document.getElementById("heroCountdown");
    if (headerPill) headerPill.textContent = label;
    if (heroChip) heroChip.textContent = label;
  }

  // =========================================================
  // TRAVEL VIEW
  // =========================================================
  function renderTravel() {
    const trips = getAllTrips();
    if (!trips.some((t) => t.id === appState.activeTripId)) {
      appState.activeTripId = trips[0]?.id;
    }

    const switcher = document.getElementById("tripSwitcher");
    if (switcher) {
      switcher.innerHTML = trips
        .map((t) => {
          const active = t.id === appState.activeTripId ? "active" : "";
          return `<button type="button" class="trip-tab ${active}" data-trip-id="${escapeHtml(t.id)}">
            <span>✈</span> ${escapeHtml(t.title)} <small>(${escapeHtml(t.country)})</small>
          </button>`;
        })
        .join("");
    }

    const trip = trips.find((t) => t.id === appState.activeTripId);
    const container = document.getElementById("tripDetailContainer");
    if (!trip || !container) return;

    const isCustom = appState.customTrips.some((ct) => ct.id === trip.id);

    const flightsHtml = (trip.flights || [])
      .map(
        (f) => `<article class="info-card">
          <div class="info-card-label">${escapeHtml(f.direction)}</div>
          <h3>${escapeHtml(f.airline)}</h3>
          <div class="route-line">${escapeHtml(f.route)}</div>
          <p><strong>Depart:</strong> ${escapeHtml(f.depart)}</p>
          <p><strong>Arrive:</strong> ${escapeHtml(f.arrive)}</p>
          <p><strong>Duration:</strong> ${escapeHtml(f.duration)}</p>
          <p>${escapeHtml(f.details)}</p>
        </article>`
      )
      .join("");

    const hotelHtml = trip.hotel
      ? `<article class="info-card">
          <div class="info-card-label">Hotel Stay</div>
          <h3>${escapeHtml(trip.hotel.name)}</h3>
          <div class="route-line">${escapeHtml(trip.hotel.address || "")}</div>
          ${trip.hotel.checkIn ? `<p><strong>Check-in:</strong> ${escapeHtml(trip.hotel.checkIn)}</p>` : ""}
          ${trip.hotel.checkOut ? `<p><strong>Check-out:</strong> ${escapeHtml(trip.hotel.checkOut)}</p>` : ""}
          ${trip.hotel.room ? `<p>${escapeHtml(trip.hotel.room)}</p>` : ""}
          ${
            trip.hotel.mapUrl
              ? `<a href="${escapeHtml(trip.hotel.mapUrl)}" target="_blank" rel="noopener noreferrer" class="info-card-link">Open Hotel in Google Maps ↗</a>`
              : ""
          }
        </article>`
      : "";

    const eventsHtml =
      trip.eventsBanner && trip.eventsBanner.length
        ? `<div class="events-strip">
            <div class="events-strip-title">Verified Happenings During Our Dates (${escapeHtml(trip.dateLabel)})</div>
            <div class="events-chips">
              ${trip.eventsBanner
                .map(
                  (ev) => `<div class="event-chip ${escapeHtml(ev.tone || "")}">
                    <strong>${escapeHtml(ev.title)}</strong>
                    <span>${escapeHtml(ev.when)} · ${escapeHtml(ev.where)}</span>
                  </div>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    const dayTabsHtml = `
      <div class="day-controls">
        <div class="day-tabs" role="tablist">
          <button type="button" class="day-tab ${appState.activeDayFilter === "all" ? "active" : ""}" data-day-filter="all">All Days (${trip.days.length})</button>
          ${trip.days
            .map(
              (d) => `<button type="button" class="day-tab ${appState.activeDayFilter === d.dayNumber ? "active" : ""}" data-day-filter="${d.dayNumber}">${escapeHtml(d.shortLabel)}</button>`
            )
            .join("")}
        </div>
        <button type="button" class="btn-chip ${appState.showOptionalStops ? "active" : ""}" id="btnToggleOptionalStops">
          ${appState.showOptionalStops ? "Showing Optional Swaps" : "Main Timeline Only"}
        </button>
      </div>`;

    const visibleDays =
      appState.activeDayFilter === "all"
        ? trip.days
        : trip.days.filter((d) => d.dayNumber === appState.activeDayFilter);

    const daysHtml = visibleDays
      .map((day) => {
        const stops = appState.showOptionalStops
          ? day.stops
          : day.stops.filter((s) => s.badgeType !== "optional");

        const stopsHtml = stops
          .map((stop) => {
            const hasPoses = Boolean(stop.poseKey && POSE_LIBRARY[stop.poseKey]);
            return `<article class="stop-card" data-stop-id="${escapeHtml(stop.id)}">
              <div class="stop-photo-wrap">
                <img src="${escapeHtml(stop.photo || "assets/images/places/mbs-skyline.webp")}" alt="${escapeHtml(stop.placeName)}" class="stop-photo" loading="lazy" />
                <span class="stop-time-pill">${escapeHtml(stop.time)}</span>
              </div>
              <div class="stop-body">
                <div class="stop-top-row">
                  <span class="stop-area">${escapeHtml(stop.area || stop.placeName)}</span>
                  <span class="stop-badge ${escapeHtml(stop.badgeType || "")}">${escapeHtml(stop.badge || "Stop")}</span>
                </div>
                <h3>${escapeHtml(stop.title)}</h3>
                <p class="stop-desc">${escapeHtml(stop.description)}</p>
                ${
                  (stop.highlights && stop.highlights.length) || (stop.tips && stop.tips.length)
                    ? `<div class="stop-lists">
                        ${
                          stop.highlights?.length
                            ? `<div class="stop-list-box"><strong>Highlights</strong><ul>${stop.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul></div>`
                            : ""
                        }
                        ${
                          stop.tips?.length
                            ? `<div class="stop-list-box"><strong>Helpful Tips</strong><ul>${stop.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}</ul></div>`
                            : ""
                        }
                      </div>`
                    : ""
                }
                <div class="stop-actions">
                  ${
                    stop.mapUrl
                      ? `<a href="${escapeHtml(stop.mapUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open in Google Maps ↗</a>`
                      : ""
                  }
                  ${
                    hasPoses
                      ? `<button type="button" class="btn btn-outline btn-sm" data-open-pose="${escapeHtml(stop.poseKey)}" data-pose-place="${escapeHtml(stop.placeName)}" data-stop-ref="${escapeHtml(stop.id)}">Pose Suggestions (30)</button>`
                      : ""
                  }
                </div>
              </div>
            </article>`;
          })
          .join("");

        return `<section class="day-section">
          <div class="day-header">
            <div>
              <p class="eyebrow">${escapeHtml(day.shortLabel)} · ${escapeHtml(day.theme || "")}</p>
              <h2>${escapeHtml(day.title)}</h2>
              <p>${escapeHtml(day.summary || "")}</p>
            </div>
            ${day.pace ? `<span class="day-pace-pill">${escapeHtml(day.pace)}</span>` : ""}
          </div>
          <div class="timeline">${stopsHtml}</div>
        </section>`;
      })
      .join("");

    container.innerHTML = `
      <div class="trip-hero">
        <img src="${escapeHtml(trip.coverImage || "assets/images/places/mbs-skyline.webp")}" alt="${escapeHtml(trip.title)}" />
        <div class="trip-hero-overlay"></div>
        <div class="trip-hero-content">
          <span class="date-pill">${escapeHtml(trip.dateLabel)}</span>
          <h2>${escapeHtml(trip.title)}</h2>
          <p>${escapeHtml(trip.subtitle || "")}</p>
          ${isCustom ? `<button type="button" class="btn btn-sm btn-outline-light" style="margin-top:12px" data-delete-trip="${escapeHtml(trip.id)}">Remove Custom Trip</button>` : ""}
        </div>
      </div>
      ${flightsHtml || hotelHtml ? `<div class="logistics-grid">${flightsHtml}${hotelHtml}</div>` : ""}
      ${eventsHtml}
      ${dayTabsHtml}
      ${daysHtml}
    `;
  }

  // =========================================================
  // POSE COLLECTION MODAL & LIGHTBOX
  // =========================================================
  function spriteStyle(sheet, rect) {
    const [x, y, w, h] = rect;
    const bgW = (sheet.width / w) * 100;
    const bgH = (sheet.height / h) * 100;
    const posX = sheet.width > w ? (x / (sheet.width - w)) * 100 : 0;
    const posY = sheet.height > h ? (y / (sheet.height - h)) * 100 : 0;
    return `background-image:url('${sheet.src}');background-size:${bgW.toFixed(4)}% ${bgH.toFixed(4)}%;background-position:${posX.toFixed(4)}% ${posY.toFixed(4)}%;aspect-ratio:${w}/${h};`;
  }

  function findStopById(stopId) {
    for (const trip of getAllTrips()) {
      for (const day of trip.days || []) {
        const found = (day.stops || []).find((s) => s.id === stopId);
        if (found) return found;
      }
    }
    return null;
  }

  function openPoseModal(poseKey, placeName, stopId) {
    const entry = POSE_LIBRARY[poseKey];
    if (!entry) return;
    const stop = stopId ? findStopById(stopId) : null;
    appState.poseModal = {
      open: true,
      placeKey: poseKey,
      placeTitle: placeName || poseKey,
      tips: stop?.highlights || stop?.tips || [],
      category: "female",
      favoritesOnly: false
    };
    const modal = document.getElementById("poseModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    renderPoseModal();
  }

  function closePoseModal() {
    appState.poseModal.open = false;
    const modal = document.getElementById("poseModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function poseId(placeKey, cat, idx) {
    return `${placeKey}:${cat}:${idx}`;
  }

  function toggleFavoritePose(id) {
    const idx = appState.favoritePoses.indexOf(id);
    if (idx === -1) appState.favoritePoses.push(id);
    else appState.favoritePoses.splice(idx, 1);
    saveState();
    renderPoseModal();
    if (appState.lightbox.open) renderLightbox();
  }

  function renderPoseModal() {
    const pm = appState.poseModal;
    const entry = POSE_LIBRARY[pm.placeKey];
    if (!entry) return;

    document.getElementById("poseModalTitle").textContent = `${pm.placeTitle} — Poses`;
    document.getElementById("poseModalSub").textContent = "Browse 10 Girl, 10 Men, and 10 Couple pose ideas. Click any frame to zoom in or save ♥ favorites.";
    document.getElementById("favPoseCount").textContent = String(appState.favoritePoses.length);

    document.querySelectorAll(".pose-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.poseCat === pm.category);
    });
    document.getElementById("btnToggleFavPoses")?.classList.toggle("active", pm.favoritesOnly);

    const tipsBox = document.getElementById("poseTipsBox");
    if (tipsBox) {
      tipsBox.innerHTML = pm.tips.length
        ? `<strong>Spot Framing Notes:</strong> ${escapeHtml(pm.tips.slice(0, 2).join(" · "))}`
        : `<strong>Tip:</strong> Pick 2–3 favorite poses below, capture them in 10 minutes, and enjoy the moment together.`;
    }

    const sheet = entry[pm.category];
    const grid = document.getElementById("poseGrid");
    if (!sheet || !grid) return;

    const frames = sheet.frames
      .map((rect, idx) => ({ rect, idx, pid: poseId(pm.placeKey, pm.category, idx) }))
      .filter((item) => !pm.favoritesOnly || appState.favoritePoses.includes(item.pid));

    if (!frames.length) {
      grid.innerHTML = `<div class="pose-tips-box" style="grid-column:1/-1">No saved favorite poses in this category yet. Click ♥ on any pose to save it here.</div>`;
      return;
    }

    const catLabel = pm.category === "female" ? "Girl" : pm.category === "male" ? "Men" : "Couple";

    grid.innerHTML = frames
      .map((item) => {
        const saved = appState.favoritePoses.includes(item.pid);
        return `<div class="pose-card" data-pose-idx="${item.idx}">
          <div class="pose-sprite" style="${spriteStyle(sheet, item.rect)}"></div>
          <div class="pose-card-footer">
            <span>${catLabel} #${item.idx + 1}</span>
            <button type="button" class="pose-fav-btn ${saved ? "saved" : ""}" data-fav-pose="${escapeHtml(item.pid)}" aria-label="Toggle favorite">${saved ? "♥" : "♡"}</button>
          </div>
        </div>`;
      })
      .join("");
  }

  function openLightbox(frameIdx) {
    const pm = appState.poseModal;
    const sheet = POSE_LIBRARY[pm.placeKey]?.[pm.category];
    if (!sheet) return;
    appState.lightbox = {
      open: true,
      index: frameIdx,
      frames: sheet.frames
    };
    const lb = document.getElementById("poseLightbox");
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    renderLightbox();
  }

  function closeLightbox() {
    appState.lightbox.open = false;
    const lb = document.getElementById("poseLightbox");
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  }

  function renderLightbox() {
    const pm = appState.poseModal;
    const lb = appState.lightbox;
    const sheet = POSE_LIBRARY[pm.placeKey]?.[pm.category];
    if (!sheet) return;
    const rect = sheet.frames[lb.index];
    const frameEl = document.getElementById("lightboxFrame");
    frameEl.setAttribute("style", spriteStyle(sheet, rect));

    const catLabel = pm.category === "female" ? "Girl" : pm.category === "male" ? "Men" : "Couple";
    document.getElementById("lightboxCaption").textContent = `${catLabel} Pose #${lb.index + 1} of ${sheet.frames.length}`;
    document.getElementById("lightboxPlace").textContent = pm.placeTitle;

    const pid = poseId(pm.placeKey, pm.category, lb.index);
    const saved = appState.favoritePoses.includes(pid);
    const favBtn = document.getElementById("btnFavLightbox");
    favBtn.textContent = saved ? "♥ Saved in Favorites" : "♡ Save Favorite";
    favBtn.dataset.favPose = pid;
  }

  // =========================================================
  // ADD NEW TRIP BUILDER
  // =========================================================
  function addStopRow() {
    const container = document.getElementById("stopRowsContainer");
    if (!container) return;
    const row = document.createElement("div");
    row.className = "stop-row-card";
    row.innerHTML = `
      <input type="number" min="1" value="1" placeholder="Day" class="stop-in-day" title="Day number" />
      <input type="text" placeholder="10:00 AM" class="stop-in-time" title="Time" />
      <input type="text" placeholder="Place name *" class="stop-in-place" required />
      <input type="text" placeholder="Short note" class="stop-in-desc" />
      <button type="button" class="icon-close" style="width:30px;height:30px;font-size:16px" title="Remove">&times;</button>
    `;
    row.querySelector("button").addEventListener("click", () => row.remove());
    container.appendChild(row);
  }

  function openAddTripModal() {
    const modal = document.getElementById("addTripModal");
    const container = document.getElementById("stopRowsContainer");
    if (container && !container.children.length) addStopRow();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeAddTripModal() {
    const modal = document.getElementById("addTripModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function handleAddTripSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);
    const title = String(fd.get("title") || "").trim();
    const country = String(fd.get("country") || "").trim();
    const startDate = String(fd.get("startDate") || "");
    const endDate = String(fd.get("endDate") || "");
    if (!title || !country) return;

    const daysMap = new Map();
    document.querySelectorAll("#stopRowsContainer .stop-row-card").forEach((row, idx) => {
      const dayNum = Math.max(1, Number(row.querySelector(".stop-in-day").value) || 1);
      const time = row.querySelector(".stop-in-time").value.trim() || "Flexible";
      const place = row.querySelector(".stop-in-place").value.trim();
      const desc = row.querySelector(".stop-in-desc").value.trim() || "Added to our shared itinerary.";
      if (!place) return;
      if (!daysMap.has(dayNum)) {
        daysMap.set(dayNum, {
          dayNumber: dayNum,
          date: startDate,
          shortLabel: `Day ${dayNum}`,
          title: `Day ${dayNum} in ${country}`,
          theme: "Custom Itinerary",
          pace: "Flexible",
          summary: "Planned together on duyvyspace.",
          stops: []
        });
      }
      daysMap.get(dayNum).stops.push({
        id: `custom-${Date.now()}-${idx}`,
        time,
        title: place,
        placeName: place,
        area: country,
        badge: "Planned Stop",
        badgeType: "highlight",
        description: desc,
        highlights: [],
        tips: [],
        photo: "assets/images/places/mbs-skyline.webp",
        mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place} ${country}`)}`,
        poseKey: null
      });
    });

    if (!daysMap.size) {
      daysMap.set(1, {
        dayNumber: 1,
        date: startDate,
        shortLabel: "Day 1",
        title: `First Day in ${country}`,
        theme: "Arrival & Exploring",
        pace: "Flexible",
        summary: "Ready to fill in our favorite spots.",
        stops: []
      });
    }

    const sortedDays = Array.from(daysMap.values()).sort((a, b) => a.dayNumber - b.dayNumber);
    const flightSummary = String(fd.get("flightSummary") || "").trim();
    const hotelName = String(fd.get("hotelName") || "").trim();

    const newTrip = {
      id: `trip-${Date.now()}`,
      title,
      subtitle: String(fd.get("subtitle") || "").trim() || `Our upcoming trip to ${country}`,
      country,
      startDate,
      endDate,
      dateLabel: startDate && endDate ? `${startDate} → ${endDate}` : "Upcoming Trip",
      coverImage: "assets/images/places/mbs-skyline.webp",
      flights: flightSummary
        ? [{ direction: "Flight Notes", airline: flightSummary, route: country, depart: startDate, arrive: endDate, duration: "Saved note", details: "" }]
        : [],
      hotel: hotelName
        ? {
            name: hotelName,
            address: country,
            mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${hotelName} ${country}`)}`
          }
        : null,
      eventsBanner: [],
      days: sortedDays
    };

    appState.customTrips.push(newTrip);
    appState.activeTripId = newTrip.id;
    appState.activeDayFilter = "all";
    saveState();
    form.reset();
    document.getElementById("stopRowsContainer").innerHTML = "";
    closeAddTripModal();
    renderTravel();
  }

  // =========================================================
  // GIFT VIEW (INTERACTIVE LETTER + VOICE + POEM)
  // =========================================================
  function renderGifts() {
    const container = document.getElementById("giftContainer");
    if (!container) return;
    const letterGift = GIFTS[0];
    const poemGift = GIFTS[1];

    container.innerHTML = `
      <div class="gift-layout">
        <article class="gift-card">
          <div class="gift-head">
            <div>
              <p class="eyebrow">${escapeHtml(letterGift.badge)} · ${escapeHtml(letterGift.date)}</p>
              <h2>${escapeHtml(letterGift.title)}</h2>
              <p class="page-sub">${escapeHtml(letterGift.subtitle)}</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="btnToggleEnvelope">
              ${appState.giftVoice.envelopeOpen ? "Fold Envelope" : "Open Letter"}
            </button>
          </div>

          <div class="envelope-stage" id="envelopeStage" style="display:${appState.giftVoice.envelopeOpen ? "none" : "flex"}">
            <div class="envelope-box" id="envelopeBox" role="button" tabindex="0" aria-label="Open letter envelope">
              <div class="envelope-address">${escapeHtml(letterGift.sealLabel)}</div>
              <button type="button" class="wax-seal-btn" id="waxSealBtn">Vy</button>
              <span style="font-size:13px;color:var(--ink-soft)">${escapeHtml(letterGift.ribbonNote)}</span>
            </div>
          </div>

          <div class="letter-stationery ${appState.giftVoice.envelopeOpen ? "open" : ""}" id="letterStationery">
            <div class="voice-bar">
              <div class="voice-bar-top">
                <div class="voice-controls">
                  <button type="button" class="btn btn-primary btn-sm" id="btnVoicePlay">▶ Play My Voice</button>
                  <button type="button" class="btn-chip active" id="btnToggleLetterBg">♪ Soft Piano: On</button>
                </div>
                <span style="font-size:12.5px;color:var(--ink-mid)">Tap any paragraph to jump right there</span>
              </div>
              <div class="voice-scrubber-row">
                <span id="voiceTimeCur" style="font-size:12px;font-weight:600">0:00</span>
                <input type="range" id="voiceSeek" min="0" max="100" value="0" aria-label="Voice narration progress" />
                <span id="voiceTimeDur" style="font-size:12px;font-weight:600">0:00</span>
              </div>
            </div>

            <div class="letter-scroll" id="letterScroll">
              <p style="color:var(--ink-soft)">Loading letter...</p>
            </div>

            <div class="letter-footer">
              <div>
                <div class="script-accent" style="color:var(--rose-deep);font-size:28px">${escapeHtml(letterGift.signature)}</div>
                <p style="font-size:12.5px;color:var(--ink-soft)">${escapeHtml(letterGift.psNote)}</p>
              </div>
              <button type="button" class="btn btn-primary" id="btnPlayCompanionSong">
                ♫ Listen to Song: Chưa Gặp Đã Nhớ
              </button>
            </div>
          </div>
        </article>

        ${
          poemGift
            ? `<article class="poem-card">
                <p class="eyebrow">${escapeHtml(poemGift.badge)} · ${escapeHtml(poemGift.date)}</p>
                <h2 style="font-family:var(--font-serif);font-size:30px">${escapeHtml(poemGift.title)}</h2>
                <p style="font-size:13.5px;color:var(--ink-mid);margin-top:4px">${escapeHtml(poemGift.prompt)}</p>
                <div class="poem-lines">
                  ${poemGift.lines.map((l) => `<div>${escapeHtml(l)}</div>`).join("")}
                </div>
                <div style="font-size:13px;font-weight:600;color:var(--rose-deep)">${escapeHtml(poemGift.signature)}</div>
              </article>`
            : ""
        }
      </div>
    `;

    initGiftVoiceDom();
    loadLetterNarration();
  }

  function initGiftVoiceDom() {
    const letterGift = GIFTS[0];
    if (!appState.giftVoice.voiceAudio) {
      const va = new Audio(letterGift.narrationAudio);
      va.preload = "metadata";
      const bg = new Audio(letterGift.bgAudio);
      bg.preload = "metadata";
      bg.loop = true;
      bg.volume = 0.22;

      va.addEventListener("loadedmetadata", () => {
        const durEl = document.getElementById("voiceTimeDur");
        if (durEl) durEl.textContent = window.DuyVyPlayer.formatTime(va.duration);
      });

      va.addEventListener("timeupdate", () => {
        updateVoiceHighlight(va.currentTime);
        const curEl = document.getElementById("voiceTimeCur");
        const seekEl = document.getElementById("voiceSeek");
        if (curEl) curEl.textContent = window.DuyVyPlayer.formatTime(va.currentTime);
        if (seekEl && va.duration > 0) seekEl.value = String((va.currentTime / va.duration) * 100);
      });

      va.addEventListener("ended", () => {
        appState.giftVoice.isPlaying = false;
        bg.pause();
        updateVoiceButtonUI();
      });

      appState.giftVoice.voiceAudio = va;
      appState.giftVoice.bgAudio = bg;
    }

    const openEnvelope = () => {
      appState.giftVoice.envelopeOpen = true;
      document.getElementById("envelopeStage").style.display = "none";
      document.getElementById("letterStationery").classList.add("open");
      const btn = document.getElementById("btnToggleEnvelope");
      if (btn) btn.textContent = "Fold Envelope";
    };

    document.getElementById("envelopeBox")?.addEventListener("click", openEnvelope);
    document.getElementById("waxSealBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      openEnvelope();
    });
    document.getElementById("btnToggleEnvelope")?.addEventListener("click", () => {
      appState.giftVoice.envelopeOpen = !appState.giftVoice.envelopeOpen;
      if (!appState.giftVoice.envelopeOpen) pauseGiftVoice();
      renderGifts();
    });

    document.getElementById("btnVoicePlay")?.addEventListener("click", toggleGiftVoice);
    document.getElementById("btnToggleLetterBg")?.addEventListener("click", () => {
      appState.giftVoice.bgEnabled = !appState.giftVoice.bgEnabled;
      const btn = document.getElementById("btnToggleLetterBg");
      if (btn) {
        btn.classList.toggle("active", appState.giftVoice.bgEnabled);
        btn.textContent = appState.giftVoice.bgEnabled ? "♪ Soft Piano: On" : "♪ Soft Piano: Off";
      }
      if (!appState.giftVoice.bgEnabled) appState.giftVoice.bgAudio?.pause();
      else if (appState.giftVoice.isPlaying) appState.giftVoice.bgAudio?.play().catch(() => {});
    });

    document.getElementById("voiceSeek")?.addEventListener("input", (e) => {
      const va = appState.giftVoice.voiceAudio;
      if (va && va.duration > 0) {
        va.currentTime = (Number(e.target.value) / 100) * va.duration;
      }
    });

    document.getElementById("btnPlayCompanionSong")?.addEventListener("click", () => {
      pauseGiftVoice();
      window.DuyVyPlayer.playById(letterGift.companionSongId);
    });
  }

  async function loadLetterNarration() {
    const scroll = document.getElementById("letterScroll");
    if (!scroll) return;
    if (!appState.giftVoice.segments.length) {
      try {
        const res = await fetch(GIFTS[0].narrationJson);
        appState.giftVoice.segments = await res.json();
      } catch (_) {
        scroll.innerHTML = `<p>Could not load letter transcript.</p>`;
        return;
      }
    }

    scroll.innerHTML = appState.giftVoice.segments
      .map((seg, sIdx) => {
        const startT = seg.words[0]?.timestamp ?? 0;
        const wordsHtml = seg.words
          .map(
            (w, wIdx) =>
              `<span class="karaoke-word word-${wIdx}" data-ts="${w.timestamp}" data-end="${w.timestamp + (w.duration || 0.25)}">${escapeHtml(w.text)}</span>`
          )
          .join(" ");
        return `<p class="letter-seg" data-seg-idx="${sIdx}" data-start="${startT}">${wordsHtml}</p>`;
      })
      .join("");

    scroll.querySelectorAll(".letter-seg").forEach((el) => {
      el.addEventListener("click", () => {
        const start = Number(el.dataset.start || 0);
        const va = appState.giftVoice.voiceAudio;
        if (va) {
          va.currentTime = start;
          if (!appState.giftVoice.isPlaying) toggleGiftVoice();
        }
      });
    });

    updateVoiceButtonUI();
  }

  function updateVoiceHighlight(t) {
    const segs = document.querySelectorAll("#letterScroll .letter-seg");
    segs.forEach((segEl) => {
      const words = segEl.querySelectorAll(".karaoke-word");
      let segHasActive = false;
      words.forEach((wEl) => {
        const ts = Number(wEl.dataset.ts || 0);
        const end = Number(wEl.dataset.end || ts + 0.2);
        const isCurrent = t >= ts && t <= end + 0.12;
        const isSpoken = t > ts;
        wEl.classList.toggle("current", isCurrent);
        wEl.classList.toggle("spoken", isSpoken);
        if (isCurrent) segHasActive = true;
      });
      segEl.classList.toggle("active-line", segHasActive);
    });
  }

  function updateVoiceButtonUI() {
    const btn = document.getElementById("btnVoicePlay");
    if (btn) {
      btn.textContent = appState.giftVoice.isPlaying ? "⏸ Pause Voice" : "▶ Play My Voice";
    }
  }

  async function toggleGiftVoice() {
    const va = appState.giftVoice.voiceAudio;
    const bg = appState.giftVoice.bgAudio;
    if (!va) return;

    if (appState.giftVoice.isPlaying) {
      pauseGiftVoice();
    } else {
      window.DuyVyPlayer?.pause();
      try {
        await va.play();
        appState.giftVoice.isPlaying = true;
        if (appState.giftVoice.bgEnabled && bg) {
          bg.play().catch(() => {});
        }
      } catch (_) {
        appState.giftVoice.isPlaying = false;
      }
      updateVoiceButtonUI();
    }
  }

  function pauseGiftVoice() {
    appState.giftVoice.voiceAudio?.pause();
    appState.giftVoice.bgAudio?.pause();
    appState.giftVoice.isPlaying = false;
    updateVoiceButtonUI();
  }

  window.pauseGiftVoice = pauseGiftVoice;

  // =========================================================
  // MUSIC VIEW
  // =========================================================
  function renderMusic() {
    const container = document.getElementById("musicContainer");
    if (!container) return;
    const snap = window.DuyVyPlayer.getSnapshot();
    const song = snap.song;
    const dur = snap.duration || 0;
    const cur = snap.currentTime || 0;

    let lyricsContent = "";
    if (song.syncedJson && Array.isArray(snap.syncedSongLyrics)) {
      lyricsContent = snap.syncedSongLyrics
        .map((seg) => {
          const lineStart = seg.words[0]?.timestamp ?? 0;
          const lineEnd = (seg.words[seg.words.length - 1]?.timestamp ?? lineStart) + 0.5;
          const active = snap.isPlaying && cur >= lineStart && cur <= lineEnd;
          const text = seg.words.map((w) => w.text).join(" ");
          return `<div class="letter-seg ${active ? "active-line" : ""}" data-song-seek="${lineStart}">${escapeHtml(text)}</div>`;
        })
        .join("");
    } else if (song.lyrics) {
      lyricsContent = escapeHtml(song.lyrics);
    } else {
      lyricsContent = `<span style="color:var(--ink-soft)">No written lyric sheet attached for this track yet — press play and enjoy the song together.</span>`;
    }

    container.innerHTML = `
      <div class="music-grid">
        <div>
          <article class="now-playing-card">
            <div class="vinyl-stage">
              <div class="vinyl-disc ${snap.isPlaying ? "playing" : ""}" id="musicVinyl">
                <div class="vinyl-hole"></div>
              </div>
              <div class="np-info">
                <span class="stop-badge">${escapeHtml(song.tag || "For Vy")}</span>
                <h2 id="musicNpTitle">${escapeHtml(song.title)}</h2>
                <p id="musicNpStory">${escapeHtml(song.story || song.subtitle)}</p>
              </div>
            </div>

            <div class="voice-scrubber-row">
              <span id="musicTimeCur" style="font-size:12px;font-weight:600">${window.DuyVyPlayer.formatTime(cur)}</span>
              <input type="range" id="musicSeek" min="0" max="100" value="${dur > 0 ? (cur / dur) * 100 : 0}" aria-label="Track progress" />
              <span id="musicTimeDur" style="font-size:12px;font-weight:600">${window.DuyVyPlayer.formatTime(dur)}</span>
            </div>

            <div class="np-controls">
              <div class="np-btns">
                <button type="button" class="round-btn ${snap.shuffle ? "active-toggle" : ""}" id="musicBtnShuffle" title="Shuffle">🔀</button>
                <button type="button" class="round-btn" id="musicBtnPrev" title="Previous">⏮</button>
                <button type="button" class="round-btn main" id="musicBtnPlay" title="Play or Pause">${snap.isPlaying ? "⏸" : "▶"}</button>
                <button type="button" class="round-btn" id="musicBtnNext" title="Next">⏭</button>
                <button type="button" class="round-btn ${snap.repeat !== "off" ? "active-toggle" : ""}" id="musicBtnRepeat" title="Repeat mode">
                  ${snap.repeat === "one" ? "🔂" : "🔁"}
                </button>
              </div>
              <div style="display:flex;align-items:center;gap:8px;width:140px">
                <span aria-hidden="true">🔊</span>
                <input type="range" id="musicVolume" min="0" max="1" step="0.02" value="${snap.volume}" style="width:100%;accent-color:var(--rose)" aria-label="Music volume" />
              </div>
            </div>
          </article>

          <article class="playlist-card" style="margin-top:20px">
            <p class="eyebrow">Playlist · ${SONGS.length} Original Songs</p>
            <h3 style="font-family:var(--font-serif);font-size:26px">All Songs for Vy</h3>
            <div class="playlist-items">
              ${SONGS.map((s, idx) => {
                const active = idx === snap.index ? "active" : "";
                const d = snap.durations[s.id] ? window.DuyVyPlayer.formatTime(snap.durations[s.id]) : "—:—";
                return `<button type="button" class="track-item ${active}" data-song-idx="${idx}">
                  <span class="track-left">
                    <span class="track-num">${idx === snap.index && snap.isPlaying ? "♪" : idx + 1}</span>
                    <span>
                      <span class="track-title">${escapeHtml(s.title)}</span>
                      <span class="track-sub">${escapeHtml(s.subtitle)}</span>
                    </span>
                  </span>
                  <span class="track-dur">${d}</span>
                </button>`;
              }).join("")}
            </div>
          </article>
        </div>

        <article class="lyrics-card">
          <p class="eyebrow">Lyrics &amp; Story</p>
          <h3 style="font-family:var(--font-serif);font-size:28px">${escapeHtml(song.title)}</h3>
          <div class="lyrics-body" id="musicLyricsBody">${lyricsContent}</div>
        </article>
      </div>
    `;
  }

  function syncMusicProgressOnly(snap) {
    if (appState.route !== "music") return;
    const seek = document.getElementById("musicSeek");
    const curEl = document.getElementById("musicTimeCur");
    const durEl = document.getElementById("musicTimeDur");
    const playBtn = document.getElementById("musicBtnPlay");
    const vinyl = document.getElementById("musicVinyl");
    const npTitle = document.getElementById("musicNpTitle");

    // If song changed, re-render full music panel cleanly
    if (npTitle && npTitle.textContent !== snap.song.title) {
      renderMusic();
      return;
    }

    if (curEl) curEl.textContent = window.DuyVyPlayer.formatTime(snap.currentTime);
    if (durEl) durEl.textContent = window.DuyVyPlayer.formatTime(snap.duration);
    if (seek && snap.duration > 0) seek.value = String((snap.currentTime / snap.duration) * 100);
    if (playBtn) playBtn.textContent = snap.isPlaying ? "⏸" : "▶";
    if (vinyl) vinyl.classList.toggle("playing", snap.isPlaying);

    if (snap.song.syncedJson && Array.isArray(snap.syncedSongLyrics)) {
      document.querySelectorAll("#musicLyricsBody .letter-seg").forEach((el, idx) => {
        const seg = snap.syncedSongLyrics[idx];
        if (!seg) return;
        const start = seg.words[0]?.timestamp ?? 0;
        const end = (seg.words[seg.words.length - 1]?.timestamp ?? start) + 0.5;
        el.classList.toggle("active-line", snap.isPlaying && snap.currentTime >= start && snap.currentTime <= end);
      });
    }
  }

  // =========================================================
  // GLOBAL EVENT DELEGATION
  // =========================================================
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const routeLink = e.target.closest("[data-route]");
      if (routeLink) {
        e.preventDefault();
        setRoute(routeLink.dataset.route);
        return;
      }

      const tripTab = e.target.closest("[data-trip-id]");
      if (tripTab) {
        appState.activeTripId = tripTab.dataset.tripId;
        appState.activeDayFilter = "all";
        renderTravel();
        return;
      }

      const delTrip = e.target.closest("[data-delete-trip]");
      if (delTrip) {
        const id = delTrip.dataset.deleteTrip;
        appState.customTrips = appState.customTrips.filter((t) => t.id !== id);
        appState.activeTripId = DEFAULT_TRIPS[0].id;
        saveState();
        renderTravel();
        return;
      }

      const dayTab = e.target.closest("[data-day-filter]");
      if (dayTab) {
        const val = dayTab.dataset.dayFilter;
        appState.activeDayFilter = val === "all" ? "all" : Number(val);
        renderTravel();
        return;
      }

      if (e.target.closest("#btnToggleOptionalStops")) {
        appState.showOptionalStops = !appState.showOptionalStops;
        renderTravel();
        return;
      }

      const poseBtn = e.target.closest("[data-open-pose]");
      if (poseBtn) {
        openPoseModal(poseBtn.dataset.openPose, poseBtn.dataset.posePlace, poseBtn.dataset.stopRef);
        return;
      }

      const favBtn = e.target.closest("[data-fav-pose]");
      if (favBtn) {
        e.stopPropagation();
        toggleFavoritePose(favBtn.dataset.favPose);
        return;
      }

      const poseCard = e.target.closest(".pose-card");
      if (poseCard) {
        openLightbox(Number(poseCard.dataset.poseIdx));
        return;
      }

      const poseTab = e.target.closest(".pose-tab");
      if (poseTab) {
        appState.poseModal.category = poseTab.dataset.poseCat;
        renderPoseModal();
        return;
      }

      if (e.target.closest("#btnToggleFavPoses")) {
        appState.poseModal.favoritesOnly = !appState.poseModal.favoritesOnly;
        renderPoseModal();
        return;
      }

      const songItem = e.target.closest("[data-song-idx]");
      if (songItem) {
        window.DuyVyPlayer.loadSong(Number(songItem.dataset.songIdx), true);
        return;
      }

      const songSeekLine = e.target.closest("[data-song-seek]");
      if (songSeekLine) {
        window.DuyVyPlayer.seekToSeconds(Number(songSeekLine.dataset.songSeek));
        return;
      }

      if (e.target.closest("#musicBtnPlay")) { window.DuyVyPlayer.togglePlay(); return; }
      if (e.target.closest("#musicBtnNext")) { window.DuyVyPlayer.next(); return; }
      if (e.target.closest("#musicBtnPrev")) { window.DuyVyPlayer.prev(); return; }
      if (e.target.closest("#musicBtnShuffle")) { window.DuyVyPlayer.toggleShuffle(); renderMusic(); return; }
      if (e.target.closest("#musicBtnRepeat")) { window.DuyVyPlayer.cycleRepeat(); renderMusic(); return; }
    });

    document.addEventListener("input", (e) => {
      if (e.target.id === "musicSeek") window.DuyVyPlayer.seekToPercent(Number(e.target.value));
      if (e.target.id === "musicVolume") window.DuyVyPlayer.setVolume(e.target.value);
    });

    // Modal & Lightbox buttons
    document.getElementById("btnClosePoseModal")?.addEventListener("click", closePoseModal);
    document.getElementById("poseModal")?.addEventListener("click", (e) => {
      if (e.target.id === "poseModal") closePoseModal();
    });

    document.getElementById("btnCloseLightbox")?.addEventListener("click", closeLightbox);
    document.getElementById("poseLightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "poseLightbox") closeLightbox();
    });
    document.getElementById("btnPrevPose")?.addEventListener("click", () => {
      const len = appState.lightbox.frames.length || 10;
      appState.lightbox.index = (appState.lightbox.index - 1 + len) % len;
      renderLightbox();
    });
    document.getElementById("btnNextPose")?.addEventListener("click", () => {
      const len = appState.lightbox.frames.length || 10;
      appState.lightbox.index = (appState.lightbox.index + 1) % len;
      renderLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (appState.lightbox.open) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") document.getElementById("btnPrevPose")?.click();
        if (e.key === "ArrowRight") document.getElementById("btnNextPose")?.click();
      } else if (appState.poseModal.open && e.key === "Escape") {
        closePoseModal();
      }
    });

    // Add Trip modal
    document.getElementById("btnOpenAddTrip")?.addEventListener("click", openAddTripModal);
    document.getElementById("btnCloseAddTrip")?.addEventListener("click", closeAddTripModal);
    document.getElementById("btnCancelAddTrip")?.addEventListener("click", closeAddTripModal);
    document.getElementById("addTripModal")?.addEventListener("click", (e) => {
      if (e.target.id === "addTripModal") closeAddTripModal();
    });
    document.getElementById("btnAddStopRow")?.addEventListener("click", addStopRow);
    document.getElementById("addTripForm")?.addEventListener("submit", handleAddTripSubmit);
  }

  // =========================================================
  // BOOTSTRAP
  // =========================================================
  document.addEventListener("DOMContentLoaded", () => {
    const local = window.DuyVySync?.loadLocal() || { customTrips: [], favoritePoses: [] };
    appState.customTrips = local.customTrips;
    appState.favoritePoses = local.favoritePoses;

    updateCountdowns();
    bindEvents();
    renderTravel();
    renderGifts();
    renderMusic();

    window.DuyVyPlayer.subscribe(syncMusicProgressOnly);

    const hashRoute = window.location.hash.replace("#", "").trim();
    if (hashRoute) setRoute(hashRoute);

    window.addEventListener("hashchange", () => {
      const r = window.location.hash.replace("#", "").trim();
      if (r) setRoute(r);
    });

    window.DuyVySync?.hydrateState((merged) => {
      appState.customTrips = merged.customTrips || [];
      appState.favoritePoses = merged.favoritePoses || [];
      const syncBadge = document.getElementById("syncBadge");
      if (syncBadge) {
        syncBadge.textContent = window.DuyVySync.isCloudEnabled() ? "Cloud + Local Sync" : "Saved locally";
      }
      renderTravel();
    });
  });
})();
