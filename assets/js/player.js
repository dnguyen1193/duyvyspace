/* Persistent Global Audio Engine & Bottom-Right Floating Music Player */
(function () {
  const songs = window.SONGS_DATA || [];
  const audio = new Audio();
  audio.preload = "metadata";

  const state = {
    index: 0,
    isPlaying: false,
    playMode: "loop", // 'loop' | 'single' | 'shuffle'
    volume: 0.85,
    drawerOpen: false,
    showLyrics: false,
    durations: {},
    syncedSongLyrics: null,
    listeners: new Set()
  };

  const PLAYER_ICONS = {
    play: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><polygon points="8.5 5 19.5 12 8.5 19"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',
    prev: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="2.4" height="14" rx="1"/><polygon points="18.5 5.5 9 12 18.5 18.5"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><polygon points="5.5 5.5 15 12 5.5 18.5"/><rect x="16.6" y="5" width="2.4" height="14" rx="1"/></svg>'
  };

  const MODE_META = {
    loop: {
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
      label: "Loop All"
    },
    single: {
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/><path d="M11 10h1.5v5" stroke-width="2"/></svg>',
      label: "Single Repeat"
    },
    shuffle: {
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
      label: "Shuffle / Random"
    }
  };

  audio.volume = state.volume;

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function currentSong() {
    return songs[state.index] || songs[0];
  }

  function notify() {
    updateFloatingUI();
    state.listeners.forEach((fn) => {
      try { fn(getSnapshot()); } catch (_) {}
    });
  }

  function getSnapshot() {
    return {
      song: currentSong(),
      index: state.index,
      isPlaying: state.isPlaying,
      playMode: state.playMode,
      modeMeta: MODE_META[state.playMode],
      volume: state.volume,
      showLyrics: state.showLyrics,
      currentTime: audio.currentTime || 0,
      duration: audio.duration || state.durations[currentSong()?.id] || 0,
      durations: state.durations,
      syncedSongLyrics: state.syncedSongLyrics
    };
  }

  async function loadSong(idx, autoplay = false) {
    if (!songs.length) return;
    state.index = ((idx % songs.length) + songs.length) % songs.length;
    const song = currentSong();
    audio.src = song.src;
    audio.load();
    state.syncedSongLyrics = null;

    if (song.syncedJson) {
      fetch(song.syncedJson)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (currentSong()?.id === song.id && Array.isArray(data)) {
            state.syncedSongLyrics = data;
            notify();
          }
        })
        .catch(() => {});
    }

    if (autoplay) {
      await play();
    } else {
      state.isPlaying = false;
      notify();
    }
  }

  // Prime audio element inside a user click gesture so auto-play after voice letter succeeds cleanly
  function primeForAutoplay(songId) {
    const idx = songs.findIndex((s) => s.id === songId);
    if (idx !== -1 && currentSong()?.id !== songId) {
      loadSong(idx, false);
    }
  }

  async function play() {
    if (!audio.src && songs.length) {
      audio.src = currentSong().src;
    }
    if (typeof window.pauseGiftVoice === "function") {
      window.pauseGiftVoice();
    }
    try {
      await audio.play();
      state.isPlaying = true;
    } catch (_) {
      state.isPlaying = false;
    }
    notify();
  }

  function pause() {
    audio.pause();
    state.isPlaying = false;
    notify();
  }

  function togglePlay() {
    if (state.isPlaying) pause();
    else play();
  }

  async function playById(songId) {
    const idx = songs.findIndex((s) => s.id === songId);
    if (idx !== -1) {
      await loadSong(idx, true);
    }
  }

  function next(auto = false) {
    if (!songs.length) return;
    if (auto && state.playMode === "single") {
      audio.currentTime = 0;
      play();
      return;
    }
    if (state.playMode === "shuffle" && songs.length > 1) {
      let rnd = state.index;
      while (rnd === state.index) rnd = Math.floor(Math.random() * songs.length);
      loadSong(rnd, true);
      return;
    }
    loadSong(state.index + 1, true);
  }

  function prev() {
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    loadSong(state.index - 1, true);
  }

  function seekToPercent(pct) {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = (pct / 100) * audio.duration;
    notify();
  }

  function seekToSeconds(sec) {
    if (!Number.isFinite(sec)) return;
    audio.currentTime = Math.max(0, sec);
    if (!state.isPlaying) play();
    else notify();
  }

  function setVolume(vol) {
    const v = Math.max(0, Math.min(1, Number(vol)));
    state.volume = v;
    audio.volume = v;
    notify();
  }

  function cyclePlayMode() {
    const order = ["loop", "single", "shuffle"];
    state.playMode = order[(order.indexOf(state.playMode) + 1) % order.length];
    notify();
  }

  function toggleLyrics() {
    state.showLyrics = !state.showLyrics;
    notify();
  }

  audio.addEventListener("loadedmetadata", () => {
    const song = currentSong();
    if (song && Number.isFinite(audio.duration)) {
      state.durations[song.id] = audio.duration;
    }
    notify();
  });

  audio.addEventListener("timeupdate", () => notify());
  audio.addEventListener("ended", () => next(true));
  audio.addEventListener("pause", () => {
    state.isPlaying = false;
    notify();
  });
  audio.addEventListener("play", () => {
    state.isPlaying = true;
    notify();
  });

  songs.forEach((s) => {
    const probe = new Audio();
    probe.preload = "metadata";
    probe.src = s.src;
    probe.addEventListener("loadedmetadata", () => {
      if (Number.isFinite(probe.duration)) {
        state.durations[s.id] = probe.duration;
        notify();
      }
    });
  });

  function renderFloatingLyrics(song, cur) {
    const box = document.getElementById("fpLyricsBox");
    if (!box) return;
    box.classList.toggle("open", state.showLyrics);
    box.setAttribute("aria-hidden", state.showLyrics ? "false" : "true");
    if (!state.showLyrics) return;

    if (song.syncedJson && Array.isArray(state.syncedSongLyrics)) {
      box.innerHTML = state.syncedSongLyrics
        .map((seg) => {
          const start = seg.words[0]?.timestamp ?? 0;
          const end = (seg.words[seg.words.length - 1]?.timestamp ?? start) + 0.5;
          const active = state.isPlaying && cur >= start && cur <= end ? "active" : "";
          const text = seg.words.map((w) => w.text).join(" ");
          return `<div class="fp-lyrics-line ${active}" data-fp-seek="${start}">${escapeHtml(text)}</div>`;
        })
        .join("");
      const activeLine = box.querySelector(".fp-lyrics-line.active");
      if (activeLine) {
        activeLine.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    } else if (song.lyrics) {
      box.textContent = song.lyrics;
    } else {
      box.innerHTML = `<span style="opacity:.7">No written lyric sheet for this track yet — just listen &amp; feel it, Em Bé.</span>`;
    }
  }

  function updateFloatingUI() {
    const song = currentSong();
    if (!song) return;

    const fab = document.getElementById("fpBtnToggleDrawer");
    const disc = document.getElementById("fpDisc");
    const btnPlayMain = document.getElementById("fpBtnPlayMain");
    const drawerTitle = document.getElementById("fpDrawerTitle");
    const drawerSub = document.getElementById("fpDrawerSub");
    const seek = document.getElementById("fpSeek");
    const timeCur = document.getElementById("fpTimeCur");
    const timeDur = document.getElementById("fpTimeDur");
    const queueList = document.getElementById("fpQueueList");
    const btnPlayMode = document.getElementById("fpBtnPlayMode");
    const btnLyrics = document.getElementById("fpBtnLyrics");

    if (fab) {
      fab.classList.toggle("playing", state.isPlaying);
      fab.title = state.isPlaying ? `Playing: ${song.title}` : "Music for Em Bé";
    }
    if (disc) disc.classList.toggle("playing", state.isPlaying);
    if (btnPlayMain) btnPlayMain.innerHTML = state.isPlaying ? PLAYER_ICONS.pause : PLAYER_ICONS.play;
    if (drawerTitle) drawerTitle.textContent = song.title;
    if (drawerSub) drawerSub.textContent = song.subtitle;

    const dur = audio.duration || state.durations[song.id] || 0;
    const cur = audio.currentTime || 0;
    if (seek && dur > 0) seek.value = String((cur / dur) * 100);
    else if (seek) seek.value = "0";
    if (timeCur) timeCur.textContent = formatTime(cur);
    if (timeDur) timeDur.textContent = formatTime(dur);

    if (btnPlayMode) {
      const meta = MODE_META[state.playMode] || MODE_META.loop;
      btnPlayMode.innerHTML = meta.icon;
      btnPlayMode.title = meta.label;
      btnPlayMode.setAttribute("aria-label", `Playback mode: ${meta.label}`);
    }
    if (btnLyrics) {
      btnLyrics.classList.toggle("active", state.showLyrics);
      btnLyrics.textContent = state.showLyrics ? "📜 Hide Lyrics" : "📜 Show Lyrics";
    }

    renderFloatingLyrics(song, cur);

    if (queueList) {
      queueList.innerHTML = songs
        .map((s, idx) => {
          const active = idx === state.index ? "active" : "";
          const durLabel = state.durations[s.id] ? formatTime(state.durations[s.id]) : "";
          return `<button type="button" class="fp-queue-item ${active}" data-fp-idx="${idx}">
            <span>${idx + 1}. ${escapeHtml(s.title)}</span>
            <span>${durLabel}</span>
          </button>`;
        })
        .join("");
    }
  }

  function setDrawerOpen(open) {
    state.drawerOpen = open;
    const drawer = document.getElementById("fpDrawer");
    const fab = document.getElementById("fpBtnToggleDrawer");
    if (drawer) {
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
    }
    if (fab) {
      fab.setAttribute("aria-expanded", open ? "true" : "false");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadSong(0, false);

    document.getElementById("fpBtnPlayMain")?.addEventListener("click", togglePlay);
    document.getElementById("fpBtnNext")?.addEventListener("click", () => next(false));
    document.getElementById("fpBtnPrev")?.addEventListener("click", prev);

    document.getElementById("fpBtnPlayMode")?.addEventListener("click", cyclePlayMode);
    document.getElementById("fpBtnLyrics")?.addEventListener("click", toggleLyrics);

    document.getElementById("fpBtnToggleDrawer")?.addEventListener("click", () => setDrawerOpen(!state.drawerOpen));
    document.getElementById("fpBtnCollapse")?.addEventListener("click", () => setDrawerOpen(false));

    document.addEventListener("click", (e) => {
      if (!state.drawerOpen) return;
      const fp = document.getElementById("floatingPlayer");
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      if (!fp || fp.contains(e.target) || path.includes(fp) || !e.target?.isConnected) return;
      setDrawerOpen(false);
    });

    document.getElementById("fpSeek")?.addEventListener("input", (e) => seekToPercent(Number(e.target.value)));
    document.getElementById("fpVolume")?.addEventListener("input", (e) => setVolume(e.target.value));

    document.getElementById("fpQueueList")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-fp-idx]");
      if (btn) loadSong(Number(btn.dataset.fpIdx), true);
    });

    document.getElementById("fpLyricsBox")?.addEventListener("click", (e) => {
      const line = e.target.closest("[data-fp-seek]");
      if (line) seekToSeconds(Number(line.dataset.fpSeek));
    });
  });

  window.DuyVyPlayer = {
    play,
    pause,
    togglePlay,
    loadSong,
    playById,
    primeForAutoplay,
    next: () => next(false),
    prev,
    seekToPercent,
    seekToSeconds,
    setVolume,
    cyclePlayMode,
    toggleLyrics,
    formatTime,
    getSnapshot,
    icons: PLAYER_ICONS,
    subscribe(fn) {
      state.listeners.add(fn);
      return () => state.listeners.delete(fn);
    }
  };
})();
