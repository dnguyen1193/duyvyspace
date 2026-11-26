/* Persistent Global Audio Engine & Bottom-Right Floating Music Player */
(function () {
  const songs = window.SONGS_DATA || [];
  const audio = new Audio();
  audio.preload = "metadata";

  const state = {
    index: 0,
    isPlaying: false,
    shuffle: false,
    repeat: "all", // 'all' | 'one' | 'off'
    volume: 0.85,
    drawerOpen: false,
    durations: {},
    syncedSongLyrics: null,
    listeners: new Set()
  };

  audio.volume = state.volume;

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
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
      shuffle: state.shuffle,
      repeat: state.repeat,
      volume: state.volume,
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

  function playById(songId) {
    const idx = songs.findIndex((s) => s.id === songId);
    if (idx !== -1) loadSong(idx, true);
  }

  function next(auto = false) {
    if (!songs.length) return;
    if (auto && state.repeat === "one") {
      audio.currentTime = 0;
      play();
      return;
    }
    if (state.shuffle && songs.length > 1) {
      let rnd = state.index;
      while (rnd === state.index) rnd = Math.floor(Math.random() * songs.length);
      loadSong(rnd, true);
      return;
    }
    if (auto && state.repeat === "off" && state.index === songs.length - 1) {
      pause();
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

  function toggleShuffle() {
    state.shuffle = !state.shuffle;
    notify();
  }

  function cycleRepeat() {
    const order = ["all", "one", "off"];
    state.repeat = order[(order.indexOf(state.repeat) + 1) % order.length];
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

  // Preload durations silently so the playlist looks complete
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

  // Floating Player DOM wiring
  function updateFloatingUI() {
    const song = currentSong();
    if (!song) return;

    const pillTitle = document.getElementById("fpPillTitle");
    const pillStatus = document.getElementById("fpPillStatus");
    const disc = document.getElementById("fpDisc");
    const btnPlay = document.getElementById("fpBtnPlay");
    const btnPlayMain = document.getElementById("fpBtnPlayMain");
    const drawerTitle = document.getElementById("fpDrawerTitle");
    const drawerSub = document.getElementById("fpDrawerSub");
    const seek = document.getElementById("fpSeek");
    const timeCur = document.getElementById("fpTimeCur");
    const timeDur = document.getElementById("fpTimeDur");
    const queueList = document.getElementById("fpQueueList");

    if (pillTitle) pillTitle.textContent = song.title;
    if (pillStatus) pillStatus.textContent = state.isPlaying ? "Playing now" : "Tap to play · " + songs.length + " songs";
    if (disc) disc.classList.toggle("playing", state.isPlaying);
    if (btnPlay) btnPlay.textContent = state.isPlaying ? "⏸" : "▶";
    if (btnPlayMain) btnPlayMain.textContent = state.isPlaying ? "⏸" : "▶";
    if (drawerTitle) drawerTitle.textContent = song.title;
    if (drawerSub) drawerSub.textContent = song.subtitle;

    const dur = audio.duration || state.durations[song.id] || 0;
    const cur = audio.currentTime || 0;
    if (seek && dur > 0) {
      seek.value = String((cur / dur) * 100);
    } else if (seek) {
      seek.value = "0";
    }
    if (timeCur) timeCur.textContent = formatTime(cur);
    if (timeDur) timeDur.textContent = formatTime(dur);

    if (queueList) {
      queueList.innerHTML = songs
        .map((s, idx) => {
          const active = idx === state.index ? "active" : "";
          const durLabel = state.durations[s.id] ? formatTime(state.durations[s.id]) : "";
          return `<button type="button" class="fp-queue-item ${active}" data-fp-idx="${idx}">
            <span>${idx + 1}. ${s.title}</span>
            <span>${durLabel}</span>
          </button>`;
        })
        .join("");
    }
  }

  function setDrawerOpen(open) {
    state.drawerOpen = open;
    const drawer = document.getElementById("fpDrawer");
    if (drawer) {
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadSong(0, false);

    document.getElementById("fpBtnPlay")?.addEventListener("click", togglePlay);
    document.getElementById("fpBtnPlayMain")?.addEventListener("click", togglePlay);
    document.getElementById("fpBtnNext")?.addEventListener("click", () => next(false));
    document.getElementById("fpBtnNextMini")?.addEventListener("click", () => next(false));
    document.getElementById("fpBtnPrev")?.addEventListener("click", prev);
    document.getElementById("fpBtnPrevMini")?.addEventListener("click", prev);

    document.getElementById("fpBtnToggleDrawer")?.addEventListener("click", () => setDrawerOpen(!state.drawerOpen));
    document.getElementById("fpTrackMetaBtn")?.addEventListener("click", () => setDrawerOpen(!state.drawerOpen));
    document.getElementById("fpBtnCollapse")?.addEventListener("click", () => setDrawerOpen(false));

    document.getElementById("fpSeek")?.addEventListener("input", (e) => seekToPercent(Number(e.target.value)));
    document.getElementById("fpVolume")?.addEventListener("input", (e) => setVolume(e.target.value));

    document.getElementById("fpQueueList")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-fp-idx]");
      if (btn) loadSong(Number(btn.dataset.fpIdx), true);
    });
  });

  window.DuyVyPlayer = {
    play,
    pause,
    togglePlay,
    loadSong,
    playById,
    next: () => next(false),
    prev,
    seekToPercent,
    seekToSeconds,
    setVolume,
    toggleShuffle,
    cycleRepeat,
    formatTime,
    getSnapshot,
    subscribe(fn) {
      state.listeners.add(fn);
      return () => state.listeners.delete(fn);
    }
  };
})();
