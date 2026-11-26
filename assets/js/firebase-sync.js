/* Optional Firebase Firestore cloud sync for custom trips & favorite poses.
   Falls back cleanly to localStorage whenever offline or Firestore permissions are unavailable. */
(function () {
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyA8_VC8I-OPLgfoS8vYSmy5dNyiFtE3nM4",
    authDomain: "duy-and-vy-travel-vault.firebaseapp.com",
    databaseURL: "https://duy-and-vy-travel-vault-default-rtdb.firebaseio.com",
    projectId: "duy-and-vy-travel-vault",
    storageBucket: "duy-and-vy-travel-vault.firebasestorage.app",
    messagingSenderId: "544769463128",
    appId: "1:544769463128:web:6b7f552e62196411788b2d"
  };

  const LOCAL_KEY = "duyvyspace_state_v1";
  const DOC_COLLECTION = "duyvyspace_state";
  const DOC_ID = "shared";

  let db = null;
  let cloudReady = false;

  function loadLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (!raw) return { customTrips: [], favoritePoses: [] };
      const parsed = JSON.parse(raw);
      return {
        customTrips: Array.isArray(parsed.customTrips) ? parsed.customTrips : [],
        favoritePoses: Array.isArray(parsed.favoritePoses) ? parsed.favoritePoses : []
      };
    } catch (_) {
      return { customTrips: [], favoritePoses: [] };
    }
  }

  function saveLocal(state) {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  async function initCloud() {
    try {
      if (typeof firebase === "undefined" || !FIREBASE_CONFIG.apiKey) return false;
      if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
      }
      db = firebase.firestore();
      try {
        const auth = firebase.auth();
        if (!auth.currentUser) {
          await auth.signInAnonymously().catch(() => null);
        }
      } catch (_) {}
      cloudReady = true;
      return true;
    } catch (_) {
      cloudReady = false;
      return false;
    }
  }

  async function hydrateState(onCloudUpdate) {
    const localState = loadLocal();
    const ok = await initCloud();
    if (!ok || !db) return localState;

    try {
      const snap = await db.collection(DOC_COLLECTION).doc(DOC_ID).get();
      if (snap.exists) {
        const remote = snap.data() || {};
        const merged = {
          customTrips: mergeTrips(localState.customTrips, remote.customTrips),
          favoritePoses: Array.from(new Set([...(localState.favoritePoses || []), ...(remote.favoritePoses || [])]))
        };
        saveLocal(merged);
        if (typeof onCloudUpdate === "function") onCloudUpdate(merged);
        return merged;
      }
    } catch (_) {
      // Silent fallback to localStorage
    }
    return localState;
  }

  function mergeTrips(localArr, remoteArr) {
    const map = new Map();
    [...(remoteArr || []), ...(localArr || [])].forEach((t) => {
      if (t && t.id) map.set(t.id, t);
    });
    return Array.from(map.values());
  }

  async function persistState(state) {
    saveLocal(state);
    if (!cloudReady || !db) return;
    try {
      await db.collection(DOC_COLLECTION).doc(DOC_ID).set(
        {
          customTrips: state.customTrips || [],
          favoritePoses: state.favoritePoses || [],
          updatedAt: new Date().toISOString()
        },
        { merge: true }
      );
    } catch (_) {
      // Silent fallback
    }
  }

  window.DuyVySync = {
    loadLocal,
    saveLocal,
    hydrateState,
    persistState,
    isCloudEnabled: () => cloudReady
  };
})();
