(() => {
  const unlockedEpisodeKey = "jelajah-gerak-unlocked-episode";

  function getUnlockedEpisode() {
    const stored = window.localStorage.getItem(unlockedEpisodeKey);
    if (stored === null) return 1;

    const unlockedEpisode = Number(stored);
    if (!Number.isInteger(unlockedEpisode) || unlockedEpisode < 1 || unlockedEpisode > 5) {
      throw new Error("Progres episode tersimpan tidak valid.");
    }
    return unlockedEpisode;
  }

  function isEpisodeUnlocked(episodeNumber) {
    if (!Number.isInteger(episodeNumber) || episodeNumber < 1 || episodeNumber > 4) {
      throw new RangeError(`Nomor episode tidak valid: ${episodeNumber}`);
    }
    return episodeNumber <= getUnlockedEpisode();
  }

  function hasMilestone(episodeNumber, milestone) {
    return window.localStorage.getItem(`jelajah-gerak-episode-${episodeNumber}-${milestone}`) === "1";
  }

  function markMilestone(episodeNumber, milestone) {
    if (!isEpisodeUnlocked(episodeNumber)) {
      throw new Error(`Episode ${episodeNumber} masih terkunci.`);
    }
    if (milestone !== "last-page" && milestone !== "quiz-passed") {
      throw new TypeError(`Progres episode tidak dikenal: ${milestone}`);
    }

    window.localStorage.setItem(`jelajah-gerak-episode-${episodeNumber}-${milestone}`, "1");
    if (hasMilestone(episodeNumber, "last-page") && hasMilestone(episodeNumber, "quiz-passed")) {
      const unlockedEpisode = getUnlockedEpisode();
      if (unlockedEpisode <= episodeNumber) {
        window.localStorage.setItem(unlockedEpisodeKey, String(episodeNumber + 1));
      }
    }

    window.dispatchEvent(new Event("episode-progress-change"));
    return getUnlockedEpisode() > episodeNumber;
  }

  window.EpisodeProgress = Object.freeze({
    getUnlockedEpisode,
    isEpisodeUnlocked,
    markMilestone
  });

  const route = /(?:^|\/)episode-([1-4])\.html$/i.exec(window.location.pathname);
  if (route && !isEpisodeUnlocked(Number(route[1]))) {
    document.documentElement.style.visibility = "hidden";
    window.location.replace(new URL("index.html#episode", window.location.href).href);
  }
})();
