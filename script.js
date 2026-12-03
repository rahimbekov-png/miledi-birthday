const letterParagraphs = [
  "Вчера я уже всё сказал, но захотелось сделать ещё вот такую штуку чисто для тебя. Не суди строго, я правда старался )",
  "Просто хотел ещё раз сказать, что мне с тобой очень легко и хорошо. Даже если просто болтаем ни о чём или скидываем друг другу всякую ерунду, настроение сразу поднимается.",
  "Нравится, какая ты настоящая — со своим характером, приколами, любовью к музыке, котикам и небу. Иногда засмотришься на что-то простое и понимаешь, как прикольно, что вообще пересеклись.",
  "Хочется, чтобы у тебя всегда оставалось время на себя, на музыку в наушниках, на долгие прогулки и на те мелочи, от которых на душе становится тепло.",
  "Желаю тебе, чтобы всё в жизни складывалось ровно так, как ты сама хочешь. Поменьше загонов и нервов, побольше поездок, спокойных вечеров и поводов улыбаться.",
  "Береги себя, Миледи. Просто знай, что ты мне очень дорога ❤️"
];

const personalNoteParagraphs = [
  "Если тебе понравилось, загадай желание и задувай свечки."
];

const photos = [
  { src: "photo/IMG_20261203_152320_186.jpg", caption: "Облака, уют и любимые моменты" },
  { src: "photo/IMG_20261203_152322_506.jpg", caption: "Твоя улыбка и настроение" },
  { src: "photo/IMG-20261129-WA0033.jpg", caption: "Тепло и атмосфера" },
  { src: "photo/IMG-20261129-WA0034.jpg", caption: "Моменты, которые хочется беречь" },
  { src: "photo/IMG-20261129-WA0035.jpg", caption: "Светлые детали" },
  { src: "photo/IMG-20261129-WA0036.jpg", caption: "A world full of wonders" }
];

const tracks = [
  {
    title: "Rihanna & Future — Loveeeeeee Song",
    src: "music/Rihanna & Future - Loveeeeeee Song.mp3"
  }
];

const envelopeBox = document.getElementById("envelopeBox");
const envelopeScreen = document.getElementById("envelopeScreen");
const letterScreen = document.getElementById("letterScreen");
const letterContent = document.getElementById("letterContent");
const enterSiteBtn = document.getElementById("enterSiteBtn");
const mainSite = document.getElementById("mainSite");
const galleryEl = document.getElementById("gallery");
const playlistEl = document.getElementById("playlist");
const audioPlayer = document.getElementById("audioPlayer");

const personalNoteContent = document.getElementById("personalNoteContent");
const cakeTriggerWrap = document.getElementById("cakeTriggerWrap");
const revealCakeBtn = document.getElementById("revealCakeBtn");
const cakeStage = document.getElementById("cakeStage");
const blowCandlesBtn = document.getElementById("blowCandlesBtn");
const cakeWishResult = document.getElementById("cakeWishResult");

function renderParagraphList(container, paragraphs) {
  if (!container) return;
  container.innerHTML = "";
  paragraphs.forEach((text, index) => {
    const p = document.createElement("p");
    p.textContent = text;
    p.style.animationDelay = `${index * 0.12}s`;
    container.appendChild(p);
  });
}

function renderLetter() {
  renderParagraphList(letterContent, letterParagraphs);
}

function renderPersonalNote() {
  renderParagraphList(personalNoteContent, personalNoteParagraphs);
}

function openEnvelope() {
  if (!envelopeBox || envelopeBox.classList.contains("opening")) return;
  envelopeBox.classList.add("opening");
  renderLetter();

  setTimeout(() => {
    if (envelopeScreen) envelopeScreen.classList.add("hidden");
    if (letterScreen) letterScreen.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 680);
}

function renderGallery() {
  if (!galleryEl) return;
  galleryEl.innerHTML = "";

  photos.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "photo-card";
    card.style.animationDelay = `${index * 0.1}s`;

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.caption;
    img.onerror = () => {
      card.style.display = "none";
    };

    const caption = document.createElement("p");
    caption.textContent = item.caption;

    card.appendChild(img);
    card.appendChild(caption);
    galleryEl.appendChild(card);
  });
}

function syncPlayingState() {
  const isPlaying = audioPlayer && !audioPlayer.paused;
  document.querySelectorAll(".track-btn").forEach((btn) => {
    const isActive = btn.classList.contains("active");
    btn.classList.toggle("playing", Boolean(isActive && isPlaying));
  });
}

function renderPlaylist() {
  if (!playlistEl || !audioPlayer) return;
  playlistEl.innerHTML = "";

  tracks.forEach((track, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "track-btn";
    btn.textContent = track.title;

    if (index === 0) {
      btn.classList.add("active");
      audioPlayer.src = track.src;
    }

    btn.addEventListener("click", () => {
      document.querySelectorAll(".track-btn").forEach((b) => {
        b.classList.remove("active", "playing");
      });
      btn.classList.add("active");
      audioPlayer.src = track.src;
      audioPlayer.play().then(syncPlayingState).catch(() => {});
    });

    playlistEl.appendChild(btn);
  });

  audioPlayer.onplay = syncPlayingState;
  audioPlayer.onpause = syncPlayingState;
  audioPlayer.onended = syncPlayingState;
}

function launchCakeConfetti() {
  if (!cakeStage) return;
  const colors = ["#6E2334", "#1F365C", "#C46E80", "#D9A441", "#4A352F"];

  for (let i = 0; i < 28; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 94 + 3}%`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty("--fall-duration", `${1.7 + Math.random() * 1.1}s`);
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    cakeStage.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 3100);
  }
}

if (envelopeBox) {
  envelopeBox.addEventListener("click", openEnvelope);
  envelopeBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });
}

if (enterSiteBtn) {
  enterSiteBtn.addEventListener("click", () => {
    if (letterScreen) letterScreen.classList.add("hidden");
    if (mainSite) mainSite.classList.remove("hidden");
    renderGallery();
    renderPlaylist();
    renderPersonalNote();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (revealCakeBtn && cakeStage) {
  revealCakeBtn.addEventListener("click", () => {
    if (cakeTriggerWrap) cakeTriggerWrap.classList.add("hidden");
    cakeStage.classList.remove("hidden");
    cakeStage.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

if (blowCandlesBtn && cakeStage) {
  blowCandlesBtn.addEventListener("click", () => {
    const alreadyBlown = cakeStage.classList.contains("blown");

    if (!alreadyBlown) {
      cakeStage.classList.add("blown");
      if (cakeWishResult) cakeWishResult.classList.remove("hidden");
      blowCandlesBtn.textContent = "Зажечь снова";
      launchCakeConfetti();
    } else {
      cakeStage.classList.remove("blown");
      if (cakeWishResult) cakeWishResult.classList.add("hidden");
      blowCandlesBtn.textContent = "Задуть свечи";
    }
  });
}