(() => {
const episodes = {
  2: {
    title: "Jejak Gerak Nusantara",
    info: "Tari Nusantara memiliki ragam bentuk dan fungsi. Ada tari tradisional maupun modern, serta tari tunggal, berpasangan, dan kelompok.",
    pages: [
      {
        file: "episode-2-festival.png",
        title: "Gerbang Festival Ragam Tari",
        alt: "Mara, Raka, Sinta, dan Gatra tiba di Festival Ragam Tari dan melihat berbagai pertunjukan Nusantara.",
        sound: "traditional",
        narration: "Akhirnya, Mara dan teman-temannya tiba di Festival Ragam Tari. Dari kejauhan, alunan musik menyambut mereka. Wah, ada begitu banyak pertunjukan dari berbagai daerah! Mereka pun tak sabar untuk melihatnya."
      },
      {
        file: "episode-2-traditional-modern.png",
        title: "Tari Tradisional dan Tari Modern",
        alt: "Gatra menjelaskan perbedaan tari tradisional yang diwariskan turun-temurun dan tari modern yang berkembang mengikuti zaman.",
        sound: "modern",
        narration: "Di festival, Gatra mengajak mereka membandingkan dua jenis tari. Tari tradisional diwariskan dari generasi ke generasi, sementara tari modern terus berkembang mengikuti zaman. Keduanya punya keunikan masing-masing."
      },
      {
        file: "episode-2-dancers.png",
        title: "Bentuk Tari Berdasarkan Jumlah Penari",
        alt: "Ilustrasi tari tunggal, tari berpasangan, dan tari kelompok dengan jumlah penari yang berbeda.",
        sound: "modern",
        narration: "Raka lalu memperhatikan jumlah penari di atas panggung. Ada yang menari sendiri, ada yang berpasangan, dan ada pula yang bergerak bersama dalam kelompok. Menarik, ya? Jumlah penari membuat bentuk pertunjukannya terasa berbeda."
      },
      {
        file: "episode-2-quiz.png",
        title: "Fungsi Tari dan Kuis Episode 2",
        alt: "Gatra menjelaskan fungsi tari untuk upacara, hiburan, pertunjukan seni, dan pendidikan, lalu memberikan kuis.",
        sound: "traditional",
        narration: "Sebelum pulang, Gatra menjelaskan bahwa tari punya banyak fungsi. Tari dapat hadir dalam upacara, menjadi hiburan, dipentaskan sebagai karya seni, bahkan membantu kita belajar. Berapa banyak hal yang bisa diceritakan lewat gerak!"
      },
      {
        file: "episode-2-notes.png",
        title: "Catatan Raka",
        alt: "Catatan Raka merangkum beragam wajah tari Nusantara, dari bentuk berdasarkan jumlah penari hingga fungsi tari.",
        sound: "traditional",
        narration: "Di catatannya, Raka merangkum perjalanan hari ini: ragam tari Nusantara, bentuk tari berdasarkan jumlah penarinya, dan beragam fungsi tari. Festival ini membuat mereka ingin menjelajah lebih jauh."
      }
    ],
    quiz: {
      question: "Pengelompokan tari menjadi tunggal, berpasangan, dan kelompok termasuk berdasarkan...",
      answers: ["Ragam tari", "Bentuk tari", "Fungsi tari"],
      correct: 1,
      feedback: "Betul! Tunggal, berpasangan, dan kelompok adalah bentuk tari berdasarkan jumlah penarinya."
    }
  },
  3: {
    title: "Membaca Rahasia Gerak",
    info: "Ruang, waktu, dan tenaga merupakan unsur utama gerak tari. Ketiganya membentuk karakter gerakan.",
    pages: [
      {
        file: "episode-3-elements.png",
        title: "Ruang dalam Gerak",
        alt: "Mara, Raka, dan Sinta mempelajari unsur ruang, termasuk level, arah hadap, dan pola lantai.",
        sound: "traditional",
        narration: "Gatra mengajak Mara dan teman-temannya mengamati gerakan dengan saksama. Ke mana penari menghadap? Seberapa tinggi gerakannya? Bagaimana ia berpindah tempat? Semua itu berkaitan dengan unsur ruang."
      },
      {
        file: "episode-3-time.png",
        title: "Waktu dalam Gerak",
        alt: "Ilustrasi gerak tari dengan tempo lambat dan cepat untuk menunjukkan unsur waktu.",
        sound: "modern",
        narration: "Sekarang, coba dengarkan iramanya. Ada gerakan yang mengalun perlahan, lalu berubah menjadi cepat. Perubahan tempo seperti ini menunjukkan unsur waktu dalam tari."
      },
      {
        file: "episode-3-energy.png",
        title: "Tenaga dalam Gerak",
        alt: "Penari menunjukkan gerakan dengan kualitas dan intensitas tenaga yang berbeda.",
        sound: "modern",
        narration: "Lihat bagaimana tenaga mengubah kesan sebuah gerakan. Gerak yang lembut terasa berbeda dari gerak yang kuat dan tegas. Itulah unsur tenaga yang memberi karakter pada tarian."
      },
      {
        file: "episode-3-quiz.png",
        title: "Menghubungkan Unsur dan Kuis Episode 3",
        alt: "Gatra menyatukan unsur ruang, waktu, dan tenaga, lalu memberikan kuis tentang level, arah hadap, dan pola lantai.",
        sound: "traditional",
        narration: "Nah, sekarang semuanya mulai terhubung. Ruang, waktu, dan tenaga berpadu membentuk karakter tarian. Ingat, level gerak, arah hadap, dan pola lantai termasuk unsur ruang."
      },
      {
        file: "episode-3-notes.png",
        title: "Catatan Raka",
        alt: "Catatan Raka merangkum unsur ruang, waktu, dan tenaga dalam gerak tari.",
        sound: "traditional",
        narration: "Raka menuliskan tiga unsur penting yang ia temukan: ruang, waktu, dan tenaga. Dengan memahami ketiganya, kita bisa membaca lebih banyak cerita di balik gerak tari."
      }
    ],
    quiz: {
      question: "Level gerak, arah hadap, dan pola lantai merupakan bagian dari unsur utama tari, yaitu...",
      answers: ["Ruang", "Waktu", "Tenaga"],
      correct: 0,
      feedback: "Betul! Level gerak, arah hadap, dan pola lantai termasuk unsur ruang."
    }
  },
  4: {
    title: "Dari Gerak Menjadi Karya",
    info: "Gerak tari dapat berangkat dari pengamatan alam dan kegiatan sehari-hari, lalu dikembangkan dengan memperhatikan level, pola lantai, arah hadap, dan tempo.",
    pages: [
      {
        file: "episode-4-movement.png",
        title: "Gerak Murni dan Gerak Maknawi",
        alt: "Gatra menjelaskan perbedaan gerak murni yang mengutamakan keindahan dan gerak maknawi yang memiliki arti simbolis.",
        sound: "traditional",
        narration: "Gatra membuka pelajaran dengan sebuah pertanyaan. Apakah setiap gerakan hanya untuk terlihat indah? Tidak selalu. Gerak murni mengutamakan keindahan, sedangkan gerak maknawi menyampaikan arti tertentu."
      },
      {
        file: "episode-4-nature.png",
        title: "Eksplorasi Gerak dari Alam",
        alt: "Mara, Raka, dan Sinta mengamati gerak alam seperti kepakan burung dan dahan tertiup angin sebagai inspirasi tari.",
        sound: "children",
        narration: "Mereka pun mengamati alam di sekitar. Kepakan sayap burung, dahan yang menari tertiup angin—semuanya bisa menjadi inspirasi. Dari pengamatan sederhana, sebuah gerak tari mulai ditemukan."
      },
      {
        file: "episode-4-ideas.png",
        title: "Mengembangkan Gagasan dan Level Gerak",
        alt: "Teman-teman mengembangkan gagasan menjadi rangkaian gerak dengan posisi tubuh pada level tinggi, sedang, dan rendah.",
        sound: "modern",
        narration: "Setelah menemukan ide, mereka mencoba mengembangkannya menjadi rangkaian gerak. Ada gerak pada level tinggi, sedang, lalu rendah. Sedikit demi sedikit, gagasan mereka mulai terbentuk."
      },
      {
        file: "episode-4-floor-patterns.png",
        title: "Pola Lantai, Arah Hadap, dan Tempo",
        alt: "Gatra membantu teman-temannya menyusun pola lantai, arah hadap, dan tempo untuk rangkaian gerak.",
        sound: "modern",
        narration: "Gatra membantu mereka merapikan karya. Pola lantai mengatur formasi penari, arah hadap menentukan ke mana tubuh bergerak, dan tempo mengatur cepat atau lambatnya gerakan. Kini semuanya terasa selaras."
      },
      {
        file: "episode-4-performance.png",
        title: "Pentas Tari Nusantara dan Kuis Episode 4",
        alt: "Mara, Raka, Sinta, dan Gatra mementaskan karya tari Nusantara, melakukan refleksi, dan menjawab kuis.",
        sound: "applause",
        narration: "Saat tiba waktunya pentas, Mara, Raka, Sinta, dan Gatra tampil dengan penuh semangat. Gerakan yang mereka susun kini bercerita tentang alam, kebersamaan, dan budaya. Mereka sadar, sebuah tarian dapat menyimpan begitu banyak makna."
      },
      {
        file: "episode-4-notes.png",
        title: "Catatan Raka",
        alt: "Catatan Raka merangkum gerak murni, gerak maknawi, eksplorasi, pengembangan gerak, dan pementasan tari.",
        sound: "traditional",
        narration: "Di halaman terakhir catatannya, Raka mengenang seluruh perjalanan mereka—menemukan gerak, mengembangkan gagasan, lalu menampilkannya bersama. Sebuah karya tari lahir dari rasa ingin tahu dan kerja sama."
      }
    ],
    quiz: {
      question: "Gerakan tari yang diolah dari aktivitas sehari-hari dan memiliki arti simbolis tertentu disebut...",
      answers: ["Gerak Murni", "Gerak Maknawi", "Gerak Acak"],
      correct: 1,
      feedback: "Betul! Gerak maknawi menyampaikan arti atau makna simbolis tertentu."
    }
  }
};

const episodeNumber = Number(document.body.dataset.episode);
const episode = episodes[episodeNumber];

if (!episode) {
  throw new Error(`Data untuk Episode ${episodeNumber} tidak ditemukan.`);
}
if (!window.EpisodeProgress.isEpisodeUnlocked(episodeNumber)) return;

const main = document.querySelector("#konten");
const quizChapterIndex = episode.pages.findIndex((page) =>
  page.file.includes("-quiz.png") || page.file.includes("-performance.png")
);
if (quizChapterIndex < 0) {
  throw new Error(`Kuis untuk Episode ${episodeNumber} tidak ditemukan.`);
}
const chapterLinks = episode.pages.map((page, index) =>
  `<a href="#bagian-${index + 1}" data-chapter-link aria-label="${page.title}"${index === 0 ? ' aria-current="location"' : ""}>${index + 1}</a>`
).join("");
const chapters = episode.pages.map((page, index) => {
  const isQuiz = page.file.includes("-quiz.png") || page.file.includes("-performance.png");
  const dialogueId = `dialogue-${index + 1}`;
  const isLastPage = index + 1 === episode.pages.length;
  const nextEpisode = episodeNumber + 1;
  const nextEpisodeUnlocked = episodeNumber < 4 && window.EpisodeProgress.isEpisodeUnlocked(nextEpisode);
  const nextHref = !isLastPage
    ? `#bagian-${index + 2}`
    : episodeNumber < 4
      ? (nextEpisodeUnlocked ? `episode-${nextEpisode}.html` : `#bagian-${quizChapterIndex + 1}`)
      : "index.html#episode";
  const nextLabel = !isLastPage
    ? "Lanjut ↓"
    : episodeNumber < 4
      ? (nextEpisodeUnlocked ? `Lanjut ke Episode ${nextEpisode} →` : `Selesaikan kuis untuk membuka Episode ${nextEpisode} →`)
      : "Kembali ke semua episode";
  const nextEpisodeAttribute = isLastPage && episodeNumber < 4 ? ` data-next-episode="${nextEpisode}"` : "";
  const actions = [
    index === 0 ? '<button class="action-button" type="button" id="open-info">ⓘ Info</button>' : "",
    isQuiz ? '<button class="action-button primary" type="button" id="open-quiz">Kuis Gatra</button>' : "",
    `<a class="next-link"${nextEpisodeAttribute} href="${nextHref}">${nextLabel}</a>`
  ].filter(Boolean).join("");

  return `<article class="chapter" id="bagian-${index + 1}" data-chapter aria-label="${page.title}">
    <h2 class="sr-only">${page.title}</h2>
    <figure class="comic-frame">
      <img src="assets/episodes/${page.file}" alt="${page.alt}" width="1080" height="1920" data-dialogue-id="${dialogueId}" aria-controls="${dialogueId}" aria-expanded="false"${index === 0 ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>
      <aside class="dialogue-bubble" id="${dialogueId}" aria-label="Balon dialog" aria-live="polite" hidden>
        <span class="dialogue-speaker">Bisikan dari halaman</span>
        <p class="dialogue-copy">${page.narration}</p>
      </aside>
    </figure>
    <div class="chapter-actions">
      <button class="action-button dialogue-toggle" type="button" aria-controls="${dialogueId}" aria-expanded="false">💬 Buka dialog</button>
      ${actions}
    </div>
  </article>`;
}).join("");

document.title = `Episode ${episodeNumber}: ${episode.title} — Jelajah Gerak`;
document.querySelector("#reader-title").textContent = episode.title;
document.querySelector("#episode-heading").textContent = `Episode ${episodeNumber}: ${episode.title}`;
main.insertAdjacentHTML("beforeend", `
  <nav class="reading-nav" aria-label="Navigasi bagian cerita">
    <button class="chapter-step" type="button" data-chapter-step="-1" aria-label="Bagian sebelumnya" disabled>←</button>
    <div class="chapter-links">${chapterLinks}</div>
    <button class="chapter-step" type="button" data-chapter-step="1" aria-label="Bagian berikutnya">→</button>
    <div class="progress-row">
      <div class="progress-track" id="progress-track" role="progressbar" aria-label="Progres membaca episode" aria-valuemin="1" aria-valuemax="${episode.pages.length}" aria-valuenow="1">
        <div class="progress-fill" id="progress-fill"></div>
      </div>
      <p class="progress-label" id="progress-label">1 / ${episode.pages.length}</p>
    </div>
  </nav>
  <div class="wrap">${chapters}</div>
`);

const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const progressLabel = document.querySelector("#progress-label");
const chapterElements = Array.from(document.querySelectorAll("[data-chapter]"));
const links = Array.from(document.querySelectorAll("[data-chapter-link]"));
const stepButtons = Array.from(document.querySelectorAll("[data-chapter-step]"));
const bookStage = main.querySelector(".wrap");
const initialChapterHash = /^#bagian-(\d+)$/.exec(window.location.hash);
const requestedChapter = initialChapterHash ? Number(initialChapterHash[1]) - 1 : 0;
const initialChapter = requestedChapter >= 0 && requestedChapter < chapterElements.length ? requestedChapter : 0;
chapterElements[initialChapter].classList.add("is-active");
const soundButton = document.querySelector("#sound-toggle");
const soundLabel = document.querySelector("#sound-label");
const soundStatus = document.querySelector("#sound-status");
const soundSelect = document.querySelector("#sound-select");
const narrationButton = document.querySelector("#narration-toggle");
const narrationIcon = document.querySelector("#narration-icon");
const narrationLabel = document.querySelector("#narration-label");
const narrationSelect = document.querySelector("#narration-select");
const soundVolume = document.querySelector("#sound-volume");
const soundVolumeLabel = document.querySelector("#sound-volume-label");
const backgroundAudio = document.querySelector("#background-audio");
const effectAudio = document.querySelector("#effect-audio");
const narrationAudio = document.querySelector("#narration-audio");
const infoDialog = document.querySelector("#info-dialog");
const quizDialog = document.querySelector("#quiz-dialog");
const infoButton = document.querySelector("#open-info");
const quizButton = document.querySelector("#open-quiz");
const quizFeedback = document.querySelector("#quiz-feedback");
const audioSourcePromises = new Map();
let activeChapter = 0;
let isTurningPage = false;
let swipeStart = null;
let suppressTapUntil = 0;
let soundEnabled = false;
let narrationPlaying = false;
const soundTracks = {
  traditional: { src: "assets/audio/gamelan-yogyakarta.ogg", label: "Gamelan Jawa", loop: true },
  modern: { src: "assets/audio/dance-beat.mp3", label: "Dance modern", loop: true },
  children: { src: "assets/audio/gowak-maling.wav", label: "Lagu anak Bali", loop: true },
  applause: { src: "assets/audio/applause-cheer.ogg", label: "Tepuk tangan dan sorak", loop: false }
};
const narrationTracks = {
  2: [
    { src: "assets/audio/sinta-episode-2-versi-1.mp3", label: "Episode 2 — Versi 1" },
    { src: "assets/audio/sinta-episode-2-versi-2.mp3", label: "Episode 2 — Versi 2" }
  ],
  3: [
    { src: "assets/audio/sinta-episode-3.mp3", label: "Episode 3" }
  ],
  4: [
    { src: "assets/audio/sinta-episode-4-versi-1.mp3", label: "Episode 4 — Versi 1" },
    { src: "assets/audio/sinta-episode-4-versi-2.mp3", label: "Episode 4 — Versi 2" }
  ]
};

document.querySelector("#info-copy").textContent = episode.info;
document.querySelector("#quiz-title").textContent = episode.quiz.question;
document.querySelector("#answer-list").innerHTML = episode.quiz.answers.map((answer, index) =>
  `<button class="answer-button" type="button" data-correct="${index === episode.quiz.correct}">${answer}</button>`
).join("");
narrationSelect.innerHTML = narrationTracks[episodeNumber].map((track, index) =>
  `<option value="${index}">${track.label}</option>`
).join("");
progressFill.style.width = `${100 / episode.pages.length}%`;

function updateNextEpisodeLink() {
  const link = document.querySelector("[data-next-episode]");
  if (!link) return;
  const nextEpisode = Number(link.dataset.nextEpisode);
  const unlocked = window.EpisodeProgress.isEpisodeUnlocked(nextEpisode);
  link.href = unlocked ? `episode-${nextEpisode}.html` : `#bagian-${quizChapterIndex + 1}`;
  link.textContent = unlocked
    ? `Lanjut ke Episode ${nextEpisode} →`
    : `Selesaikan kuis untuk membuka Episode ${nextEpisode} →`;
}

function markLastPageReached() {
  const nextEpisodeUnlocked = window.EpisodeProgress.markMilestone(episodeNumber, "last-page");
  updateNextEpisodeLink();
  if (nextEpisodeUnlocked && episodeNumber < 4) {
    soundStatus.textContent = `Episode ${episodeNumber + 1} kini terbuka.`;
  }
}

function getPlayableAudioSource(source) {
  if (window.location.protocol !== "file:") return Promise.resolve(source);
  if (!audioSourcePromises.has(source)) {
    audioSourcePromises.set(source, fetch(source)
      .then((response) => {
        if (!response.ok) throw new Error(`File audio tidak ditemukan: ${source}`);
        return response.blob();
      })
      .then((blob) => URL.createObjectURL(blob)));
  }
  return audioSourcePromises.get(source);
}

function setActiveChapter(index) {
  if (index < 0 || index >= chapterElements.length || index === activeChapter) return;
  activeChapter = index;
  if (index === chapterElements.length - 1) markLastPageReached();
  links.forEach((link, linkIndex) => {
    if (linkIndex === index) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  progressTrack.setAttribute("aria-valuenow", String(index + 1));
  progressFill.style.width = `${((index + 1) / chapterElements.length) * 100}%`;
  progressLabel.textContent = `${index + 1} / ${chapterElements.length}`;
  stepButtons.forEach((button) => {
    button.disabled = index + Number(button.dataset.chapterStep) < 0
      || index + Number(button.dataset.chapterStep) >= chapterElements.length;
  });
  effectAudio.pause();
  effectAudio.currentTime = 0;
  if (soundEnabled) playCurrentSoundscape(true);
}

function turnToChapter(index, updateHistory) {
  if (index < 0 || index >= chapterElements.length || index === activeChapter || isTurningPage) return;

  const outgoingChapter = chapterElements[activeChapter];
  const incomingChapter = chapterElements[index];
  const turnClass = index > activeChapter ? "turn-forward" : "turn-backward";
  isTurningPage = true;
  incomingChapter.classList.add("is-active");
  outgoingChapter.classList.remove("is-active");
  outgoingChapter.classList.add("is-turning-out", turnClass);
  setActiveChapter(index);
  incomingChapter.scrollIntoView({ behavior: "auto", block: "start" });

  if (updateHistory !== false) history.pushState(null, "", `#bagian-${index + 1}`);

  const turningPage = outgoingChapter.querySelector(".comic-frame");
  let transitionTimeout;
  const finishTurn = (event) => {
    if (event && event.target !== turningPage) return;
    outgoingChapter.classList.remove("is-turning-out", turnClass);
    turningPage.removeEventListener("animationend", finishTurn);
    window.clearTimeout(transitionTimeout);
    isTurningPage = false;
  };
  turningPage.addEventListener("animationend", finishTurn);
  transitionTimeout = window.setTimeout(finishTurn, 850);
}

function toggleDialogue(chapter, point) {
  const image = chapter.querySelector(".comic-frame img");
  const bubble = chapter.querySelector(".dialogue-bubble");
  const button = chapter.querySelector(".dialogue-toggle");
  const expanded = bubble.hidden;
  bubble.hidden = !expanded;
  image.setAttribute("aria-expanded", String(expanded));
  button.setAttribute("aria-expanded", String(expanded));
  button.textContent = expanded ? "💬 Tutup dialog" : "💬 Buka dialog";

  if (expanded && point) {
    const bounds = image.getBoundingClientRect();
    const x = ((point.x - bounds.left) / bounds.width) * 100;
    const y = ((point.y - bounds.top) / bounds.height) * 100;
    bubble.style.setProperty("--dialogue-x", `${Math.min(88, Math.max(12, x))}%`);
    bubble.style.setProperty("--dialogue-y", `${Math.min(72, Math.max(28, y))}%`);
  } else if (expanded) {
    bubble.style.setProperty("--dialogue-x", "50%");
    bubble.style.setProperty("--dialogue-y", "50%");
  }
}

bookStage.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "touch" || isTurningPage) return;
  if (event.target.closest("button, a, input, select, summary")) return;
  swipeStart = { x: event.clientX, y: event.clientY };
});
window.addEventListener("pointerup", (event) => {
  if (!swipeStart) return;
  const deltaX = event.clientX - swipeStart.x;
  const deltaY = event.clientY - swipeStart.y;
  swipeStart = null;
  if (Math.abs(deltaX) < 55 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
  suppressTapUntil = performance.now() + 500;
  turnToChapter(activeChapter + (deltaX < 0 ? 1 : -1));
});
window.addEventListener("pointercancel", () => { swipeStart = null; });

if (initialChapter !== activeChapter) setActiveChapter(initialChapter);

function getSelectedSoundscape() {
  const key = soundSelect.value === "auto" ? episode.pages[activeChapter].sound : soundSelect.value;
  return { key, track: soundTracks[key] };
}

async function playCurrentSoundscape(forceRestart) {
  const { key, track } = getSelectedSoundscape();
  if (!track) throw new Error(`Backsound "${key}" tidak tersedia.`);

  const changed = backgroundAudio.dataset.track !== key;
  const shouldPlay = changed || backgroundAudio.paused || (forceRestart && !track.loop);
  if (!shouldPlay) return;

  backgroundAudio.pause();
  backgroundAudio.currentTime = 0;
  try {
    if (changed) {
      backgroundAudio.src = await getPlayableAudioSource(track.src);
      if (!soundEnabled || getSelectedSoundscape().key !== key) return;
      backgroundAudio.dataset.track = key;
    }
    backgroundAudio.loop = track.loop;
    backgroundAudio.volume = Number(soundVolume.value);
    await backgroundAudio.play();
    soundStatus.textContent = `Backsound aktif: ${track.label}.`;
  } catch (error) {
    if (!soundEnabled) return;
    soundEnabled = false;
    soundButton.setAttribute("aria-pressed", "false");
    soundButton.setAttribute("aria-label", "Nyalakan backsound");
    soundLabel.textContent = "Nyalakan backsound";
    soundStatus.textContent = `Backsound gagal diputar: ${error.message}`;
  }
}

async function playApplauseEffect() {
  if (!soundEnabled) return;
  effectAudio.currentTime = 0;
  effectAudio.volume = Math.min(1, Number(soundVolume.value) + .25);
  try {
    effectAudio.src = await getPlayableAudioSource("assets/audio/applause-cheer.ogg");
    if (!soundEnabled) return;
    await effectAudio.play();
  } catch (error) {
    soundStatus.textContent = `Efek tepuk tangan gagal diputar: ${error.message}`;
  }
}

async function playNarration(restart) {
  const track = narrationTracks[episodeNumber][Number(narrationSelect.value)];
  try {
    if (narrationAudio.dataset.track !== track.src) {
      narrationAudio.pause();
      narrationAudio.src = await getPlayableAudioSource(track.src);
      if (narrationTracks[episodeNumber][Number(narrationSelect.value)] !== track) return;
      narrationAudio.dataset.track = track.src;
      restart = true;
    }
    if (restart || narrationAudio.ended) narrationAudio.currentTime = 0;
    narrationAudio.volume = Number(soundVolume.value);
    await narrationAudio.play();
    narrationPlaying = true;
    narrationButton.setAttribute("aria-pressed", "true");
    narrationButton.setAttribute("aria-label", "Jeda audio Sinta");
    narrationIcon.textContent = "Ⅱ";
    narrationLabel.textContent = "Jeda narasi";
    soundStatus.textContent = `Audio Sinta diputar: ${track.label}.`;
  } catch (error) {
    narrationPlaying = false;
    narrationButton.setAttribute("aria-pressed", "false");
    narrationButton.setAttribute("aria-label", "Putar audio Sinta");
    narrationIcon.textContent = "▶";
    narrationLabel.textContent = "Audio Sinta";
    soundStatus.textContent = `Audio Sinta gagal diputar: ${error.message}`;
  }
}

soundButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundButton.setAttribute("aria-pressed", String(soundEnabled));
  soundButton.setAttribute("aria-label", soundEnabled ? "Matikan backsound" : "Nyalakan backsound");
  soundLabel.textContent = soundEnabled ? "Matikan backsound" : "Nyalakan backsound";
  if (!soundEnabled) {
    backgroundAudio.pause();
    backgroundAudio.currentTime = 0;
    effectAudio.pause();
    effectAudio.currentTime = 0;
    soundStatus.textContent = "Backsound dimatikan.";
    return;
  }
  playCurrentSoundscape(true);
});

narrationButton.addEventListener("click", () => {
  if (narrationPlaying) {
    narrationAudio.pause();
    narrationPlaying = false;
    narrationButton.setAttribute("aria-pressed", "false");
    narrationButton.setAttribute("aria-label", "Putar audio Sinta");
    narrationIcon.textContent = "▶";
    narrationLabel.textContent = "Audio Sinta";
    soundStatus.textContent = "Audio Sinta dijeda.";
    return;
  }
  playNarration();
});
narrationSelect.addEventListener("change", () => {
  if (narrationPlaying) playNarration(true);
  else soundStatus.textContent = `Audio dipilih: ${narrationTracks[episodeNumber][Number(narrationSelect.value)].label}.`;
});
narrationAudio.addEventListener("ended", () => {
  narrationPlaying = false;
  narrationButton.setAttribute("aria-pressed", "false");
  narrationButton.setAttribute("aria-label", "Putar audio Sinta");
  narrationIcon.textContent = "▶";
  narrationLabel.textContent = "Audio Sinta";
  soundStatus.textContent = "Audio Sinta selesai diputar.";
});
narrationAudio.addEventListener("error", () => {
  narrationPlaying = false;
  narrationButton.setAttribute("aria-pressed", "false");
  narrationButton.setAttribute("aria-label", "Putar audio Sinta");
  narrationIcon.textContent = "▶";
  narrationLabel.textContent = "Audio Sinta";
  soundStatus.textContent = "Audio Sinta tidak dapat dimuat. Periksa file audio.";
});

soundSelect.addEventListener("change", () => {
  const { track } = getSelectedSoundscape();
  if (soundEnabled) playCurrentSoundscape(true);
  else soundStatus.textContent = `Suasana dipilih: ${track.label}. Tekan tombol backsound untuk memutar.`;
});
soundVolume.addEventListener("input", () => {
  const percentage = Math.round(Number(soundVolume.value) * 100);
  soundVolumeLabel.textContent = `${percentage}%`;
  backgroundAudio.volume = Number(soundVolume.value);
  effectAudio.volume = Math.min(1, Number(soundVolume.value) + .25);
  narrationAudio.volume = Number(soundVolume.value);
});
backgroundAudio.addEventListener("ended", () => {
  if (!backgroundAudio.loop && soundEnabled) soundStatus.textContent = "Efek suasana selesai.";
});
backgroundAudio.addEventListener("error", () => {
  if (!soundEnabled) return;
  soundEnabled = false;
  soundButton.setAttribute("aria-pressed", "false");
  soundButton.setAttribute("aria-label", "Nyalakan backsound");
  soundLabel.textContent = "Nyalakan backsound";
  soundStatus.textContent = "File backsound tidak dapat dimuat. Periksa file audio dan formatnya.";
});

document.querySelectorAll('a[href^="#bagian-"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetIndex = Number(link.hash.slice("#bagian-".length)) - 1;
    if (targetIndex < 0 || targetIndex >= chapterElements.length) return;
    event.preventDefault();
    turnToChapter(targetIndex);
  });
});
function syncChapterFromLocation() {
  const match = /^#bagian-(\d+)$/.exec(window.location.hash);
  const targetIndex = match ? Number(match[1]) - 1 : 0;
  turnToChapter(targetIndex, false);
}
window.addEventListener("popstate", syncChapterFromLocation);
window.addEventListener("hashchange", syncChapterFromLocation);
stepButtons.forEach((button) => button.addEventListener("click", () => {
  const nextChapter = activeChapter + Number(button.dataset.chapterStep);
  turnToChapter(nextChapter);
}));

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
[infoDialog, quizDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});
if (infoButton) infoButton.addEventListener("click", () => infoDialog.showModal());
if (quizButton) quizButton.addEventListener("click", () => quizDialog.showModal());

document.querySelectorAll(".answer-button").forEach((answerButton) => {
  answerButton.addEventListener("click", () => {
    if (answerButton.dataset.correct !== "true") {
      quizFeedback.textContent = "Belum tepat. Coba baca lagi catatan Gatra di bagian ini.";
      return;
    }
    const nextEpisodeUnlocked = window.EpisodeProgress.markMilestone(episodeNumber, "quiz-passed");
    quizFeedback.textContent = nextEpisodeUnlocked && episodeNumber < 4
      ? `${episode.quiz.feedback} Episode ${episodeNumber + 1} kini terbuka!`
      : episode.quiz.feedback;
    updateNextEpisodeLink();
    playApplauseEffect();
    document.querySelectorAll(".answer-button").forEach((button) => { button.disabled = true; });
  });
});

chapterElements.forEach((chapter) => {
  const image = chapter.querySelector(".comic-frame img");
  const dialogueButton = chapter.querySelector(".dialogue-toggle");
  dialogueButton.addEventListener("click", () => toggleDialogue(chapter));
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-label", `${image.alt} Tekan untuk menggerakkan ilustrasi dan membuka dialog.`);
  const animateImage = () => {
    image.classList.remove("is-animating");
    void image.offsetWidth;
    image.classList.add("is-animating");
  };
  image.addEventListener("click", (event) => {
    if (performance.now() < suppressTapUntil) {
      event.preventDefault();
      return;
    }
    animateImage();
    toggleDialogue(chapter, { x: event.clientX, y: event.clientY });
  });
  image.addEventListener("animationend", () => image.classList.remove("is-animating"));
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      animateImage();
      toggleDialogue(chapter);
    }
  });
});

soundStatus.textContent = "Backsound mati. Pilih suasana atau ikuti otomatis sesuai bagian cerita.";
updateNextEpisodeLink();
})();
