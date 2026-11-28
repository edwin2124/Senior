/* =========================================
   HOGWARTS BIRTHDAY CHRONICLES: MAIN JAVASCRIPT
   (The owl arrival lives in owl-intro.js)
========================================= */

/* 1. ELEMENT REFERENCES */

const sky = document.getElementById("sky");
const embers = document.getElementById("embers");
const owlVideo = document.getElementById("owlVideo");

const openButton = document.getElementById("openLetter");
const invitation = document.getElementById("invitation");
const seal = document.getElementById("seal");
const welcomeScreen = document.getElementById("welcomeScreen");

const nextScene = document.getElementById("nextScene");
const continueButton = document.getElementById("continueButton");
const worldScene = document.getElementById("worldScene");

const memoryScene = document.getElementById("memoryScene");
const memoryTimeline = document.getElementById("memoryTimeline");
const memoryDetail = document.getElementById("memoryDetail");
const detailDate = document.getElementById("detailDate");
const detailTitle = document.getElementById("detailTitle");
const detailText = document.getElementById("detailText");
const closeMemory = document.getElementById("closeMemory");
const memoryBack = document.getElementById("memoryBack");

const aboutScene = document.getElementById("aboutScene");
const aboutBack = document.getElementById("aboutBack");

const birthdayScene = document.getElementById("birthdayScene");
const candleButton = document.getElementById("candleButton");
const birthdayWishHint = document.getElementById("birthdayWishHint");
const birthdayMessage = document.getElementById("birthdayMessage");
const birthdayBack = document.getElementById("birthdayBack");

const chapterCards = document.querySelectorAll(".chapter-card");
const navLinks = document.querySelectorAll(".nav-link");
const chapterNotice = document.getElementById("chapterNotice");

let noticeTimer;


/* 2. NIGHT SKY AND DRIFTING EMBERS */

for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.setProperty("--duration", (1.5 + Math.random() * 3) + "s");
    star.style.setProperty("--delay", (Math.random() * 3) + "s");
    sky.appendChild(star);
}

for (let i = 0; i < 26; i++) {
    const ember = document.createElement("span");
    ember.className = "ember";
    ember.style.left = Math.random() * 100 + "%";
    ember.style.setProperty("--d", (9 + Math.random() * 10) + "s");
    ember.style.setProperty("--dl", (-Math.random() * 18) + "s");
    ember.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
    ember.style.setProperty("--s", (2 + Math.random() * 3) + "px");
    embers.appendChild(ember);
}


/* 3. MAGICAL INVITATION EFFECT */

function createMagic() {
    const rect = invitation.getBoundingClientRect();

    for (let i = 0; i < 35; i++) {
        const spark = document.createElement("span");
        spark.className = "spark";
        spark.textContent = Math.random() > 0.5 ? "✦" : "✧";
        spark.style.left = (rect.left + Math.random() * rect.width) + "px";
        spark.style.top = (rect.top + Math.random() * rect.height) + "px";
        spark.style.setProperty("--x", (Math.random() * 260 - 130) + "px");
        spark.style.setProperty("--y", (Math.random() * 260 - 130) + "px");
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 1400);
    }
}


function burstSparks(x, y, count, spread) {
    for (let i = 0; i < count; i++) {
        const spark = document.createElement("span");
        spark.className = "spark";
        spark.textContent = Math.random() > 0.5 ? "✦" : "✧";
        spark.style.left = x + "px";
        spark.style.top = y + "px";
        spark.style.fontSize = (10 + Math.random() * 14) + "px";
        spark.style.setProperty("--x", ((Math.random() * 2 - 1) * spread) + "px");
        spark.style.setProperty("--y", ((Math.random() * 2 - 1) * spread) + "px");
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 1400);
    }
}


/* 4. SCENE HELPERS */

const scenes = [nextScene, worldScene, memoryScene, aboutScene, birthdayScene];

// Show one scene and hide the others (pass null to hide all).
function showScene(target) {
    if (target !== birthdayScene) {                     // leaving the birthday page
        stopBirthdaySong();
        closeWishModal();
        closeGallery(false);
    }
    scenes.forEach(scene => {
        const on = scene === target;
        scene.classList.toggle("visible", on);
        scene.setAttribute("aria-hidden", on ? "false" : "true");
    });
    memoryDetail.classList.remove("open");
}

function setActiveNav(page) {
    navLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.page === page);
    });
}

function showNotice(message) {
    chapterNotice.textContent = message;
    chapterNotice.classList.add("show");
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => chapterNotice.classList.remove("show"), 3500);
}


/* 5. OPEN THE INVITATION */

openButton.addEventListener("click", () => {

    openButton.disabled = true;
    seal.style.transform = "scale(1.5) rotate(25deg)";
    createMagic();

    setTimeout(() => invitation.classList.add("opening"), 350);

    setTimeout(() => {
        welcomeScreen.style.display = "none";
        nextScene.classList.add("visible");
        nextScene.setAttribute("aria-hidden", "false");
    }, 1100);

});


/* 6. CHAPTER HALL */

continueButton.addEventListener("click", () => showScene(worldScene));


/* 7. MEMORY PENSIEVE STORIES (original wording, unchanged) */

const memoryStories = {

    "first-follow": {
        date: "29 JULY 2025",
        title: "The First Connection",
        text: "It began with an Instagram follow request. She accepted it and followed back. Neither of us knew what this small beginning would eventually mean. It was the first step in a connection that gradually grew."
    },

    "first-message": {
        date: "14 DECEMBER 2025",
        title: "The First Birthday Wish",
        text: "On her birthday, I sent her my first message — a birthday wish. Before our conversations became what they are today, there were simple greetings for special occasions, including New Year and Pongal."
    },

    "march-four": {
        date: "4 MARCH 2026",
        title: "A Conversation to Remember",
        text: "One of our memorable conversations lasted around two hours, beginning at approximately 8:50 in the evening. It became one of the early conversations that made this connection meaningful to me."
    },

    "may-twenty-eight": {
        date: "28 MAY 2026",
        title: "A Place to Feel Heard",
        text: "When my training experience was difficult, she shared advice and listened. I began to feel that I could speak openly with her. I described her as a comfort zone — someone with whom I could pour out what I was carrying."
    },

    "july-five": {
        date: "5 JULY 2026",
        title: "A Dream of Her Own",
        text: "She shared that Data Patterns was her dream job and spoke about the disappointment of not being selected. Her own ambitions and challenges were part of the story too."
    },

    "july-ten": {
        date: "10 JULY 2026",
        title: "When She Encouraged Me",
        text: "After another difficult placement experience, she consoled me. It was another moment when her words helped me through a disappointing time."
    },

    "eldaas": {
        date: "29 JULY 2026",
        title: "Sharing the ELDAAS News",
        text: "I shared the ELDAAS placement drive with her. It became another milestone in the story of the things we gradually began sharing with each other."
    },

    "univision": {
        date: "27 AUGUST 2026",
        title: "The Univision Update",
        text: "I shared the Univision placement drive with her. It was another part of my placement journey that I chose to tell her about."
    },

    "smartdv": {
        date: "26 SEPTEMBER 2026",
        title: "A Dream Come True",
        text: "I was selected for SmartDV. It was an important moment in my placement journey, and she was the first person I shared the news with."
    },

    "smartdv-reply": {
        date: "27 SEPTEMBER 2026",
        title: "A Reply That Made Me Smile",
        text: "She replied: “Hey thats make me happy!” A short message, but one that meant a lot to me."
    },

    "sbi": {
        date: "19 NOVEMBER 2026",
        title: "Her Own Achievement",
        text: "She shared that she had cleared SBI Prelims, with Mains coming up. It was a happy milestone in her own journey, and I was glad she shared it with me."
    },

    "november-twenty-one": {
        date: "21 NOVEMBER 2026",
        title: "A Space for Both of Us",
        text: "After her examination, she shared how she was feeling. When she said, “I was like pouring myself to you,” I told her, “Nope. You are always welcome here. I am all ears to listen.” She had listened to me through difficult moments, and I wanted her to know that the same space was open for her."
    }

};

// Card order and the short preview line shown on each card.
const memoryOrder = [
    ["first-follow", "An Instagram request. A follow back. The beginning of a connection."],
    ["first-message", "The first message you sent her."],
    ["march-four", "A conversation that lasted around two hours."],
    ["may-twenty-eight", "A difficult time, and the advice she shared."],
    ["july-five", "When she shared her dream of joining Data Patterns."],
    ["july-ten", "A moment of encouragement after a setback."],
    ["eldaas", "A placement-drive update shared with her."],
    ["univision", "Another important placement update shared with her."],
    ["smartdv", "The SmartDV selection news you shared with her."],
    ["smartdv-reply", "\"Hey thats make me happy!\""],
    ["sbi", "She shared her SBI Prelims success."],
    ["november-twenty-one", "A conversation about listening, trust and being there."]
];

// Build the 12 memory cards.
memoryOrder.forEach(([key, preview]) => {

    const story = memoryStories[key];
    const card = document.createElement("button");

    card.className = "memory-card";
    card.dataset.memory = key;

    ["memory-date", "memory-title", "memory-preview", "memory-open"].forEach((cls, i) => {
        const span = document.createElement("span");
        span.className = cls;
        span.textContent = [story.date, story.title, preview, "REVEAL MEMORY ✦"][i];
        card.appendChild(span);
    });

    card.addEventListener("click", () => openMemory(key));
    memoryTimeline.appendChild(card);

});


/* 8. MEMORY PENSIEVE */

function openMemoryArchive() {
    showScene(memoryScene);
    setActiveNav("memories");
}

function openMemory(key) {

    const memory = memoryStories[key];
    if (!memory) return;

    detailDate.textContent = memory.date;
    detailTitle.textContent = memory.title;
    detailText.textContent = memory.text;

    // Restart the reveal animation.
    memoryDetail.classList.remove("open");
    void memoryDetail.offsetWidth;
    memoryDetail.classList.add("open");

    memoryDetail.scrollIntoView({ behavior: "smooth", block: "center" });

}

closeMemory.addEventListener("click", () => memoryDetail.classList.remove("open"));


/* 9. ABOUT HER */

function openAboutChapter() {
    showScene(aboutScene);
    setActiveNav("about");
}


/* 10. BIRTHDAY CELEBRATION */

function openBirthdayCelebration() {

    // Reset the birthday experience.
    resetBirthdayJourney();
    birthdayScene.classList.remove("wish-made");
    birthdayMessage.classList.remove("revealed");
    birthdayWishHint.textContent = "Close your eyes, make a wish, and let the magic begin.";
    candleButton.textContent = "Make a Wish ✨";
    candleButton.disabled = false;

    buildPhotoSky();
    showScene(birthdayScene);
    setActiveNav("birthday");
    startBirthdaySong();

}

candleButton.addEventListener("click", () => {

    if (birthdayScene.classList.contains("wish-made")) return;

    birthdayScene.classList.add("wish-made");
    birthdayWishHint.textContent = "May every beautiful wish find its way to you. ✨";
    birthdayMessage.classList.add("revealed");
    candleButton.textContent = "A Wish Made ✨";
    candleButton.disabled = true;

    // A burst of golden light from the candles
    const flames = document.querySelector(".cake-candles").getBoundingClientRect();
    burstSparks(flames.left + flames.width / 2, flames.top, 44, 240);
    setTimeout(() => burstSparks(flames.left + flames.width / 2, flames.top, 30, 340), 500);

    // Five seconds later the owls arrive with wishes, and the page gently scrolls to them.
    lettersTimer = setTimeout(() => {
        wishLetters.classList.add("show");
        setTimeout(() => wishLetters.scrollIntoView({ behavior: "smooth", block: "center" }), 700);
    }, 5000);

});


/* 11. BIRTHDAY PHOTO SKY: photos hang from the top on a slow seesaw wave; tap one to see it big for 2 seconds */

// [file name, width, height] of each photo (files are in images/birthday/thumb and /large)
const birthdayPhotos = [["p01", 1080, 566], ["p02", 513, 1920], ["p03", 1777, 1920], ["p04", 926, 1920], ["p05", 709, 1920], ["p06", 1055, 1920], ["p07", 1027, 1920], ["p08", 1920, 1410], ["p09", 1076, 1920], ["p10", 1920, 1426], ["p11", 1080, 1080], ["p12", 959, 1280], ["p13", 2508, 3072], ["p14", 576, 390], ["p15", 1280, 1036], ["p16", 960, 1280], ["p19", 1920, 1835], ["p20", 1775, 1920], ["p21", 1280, 1280], ["p22", 1280, 1280]];

const photoSky = document.getElementById("photoSky");
const photoBackdrop = document.getElementById("photoBackdrop");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

let photoItems = [];
let photoSkyBuilt = false;
let photoPopBusy = false;

// Front photos are larger and sharper, far ones smaller and softer: a little depth of field.
const PHOTO_DEPTH_SCALE = [1.12, 0.95, 0.78];
const PHOTO_DEPTH_OPACITY = [0.97, 0.92, 0.84];
const PHOTO_DEPTH_BLUR = ["0px", "0px", "0.5px"];

function photoWidth(depth) {
    return Math.min(150, Math.max(72, innerWidth * 0.095)) * PHOTO_DEPTH_SCALE[depth];
}

function buildPhotoSky() {

    if (photoSkyBuilt) return;
    photoSkyBuilt = true;

    const count = birthdayPhotos.length;

    birthdayPhotos.forEach(([id, width, height], index) => {

        const depth = [0, 1, 2, 1][index % 4];
        const row = index % 2;                         // even photos hang short, odd photos hang long
        const x = (index + 0.5) / count;                // evenly spaced across the width

        const item = document.createElement("div");
        item.className = "hang";
        item.style.setProperty("--x", (x * 100).toFixed(2) + "%");
        item.style.setProperty("--i", index);
        item.style.setProperty("--ar", Math.min(1.45, Math.max(0.72, height / width)).toFixed(2));
        item.style.setProperty("--op", PHOTO_DEPTH_OPACITY[depth]);
        item.style.setProperty("--bl", PHOTO_DEPTH_BLUR[depth]);
        item.style.setProperty("--w", photoWidth(depth).toFixed(0) + "px");

        item.innerHTML =
            '<div class="swing"><span class="string"></span>' +
            '<button class="frame" type="button" aria-label="Enlarge photo ' + (index + 1) + '">' +
            '<img src="images/birthday/thumb/' + id + '.jpg" alt="" loading="lazy" decoding="async">' +
            '</button></div>';

        item.querySelector(".frame").addEventListener("click", () => popPhoto(item, id, width, height));
        photoSky.appendChild(item);

        photoItems.push({
            el: item,
            swing: item.querySelector(".swing"),
            string: item.querySelector(".string"),
            frame: item.querySelector(".frame"),
            x, depth,
            base: row ? 56 : 16                         // hanging length in vh
        });

    });

    // Quietly load the big versions so a tap opens instantly.
    setTimeout(() => {
        birthdayPhotos.forEach(([id]) => { new Image().src = "images/birthday/large/" + id + ".jpg"; });
    }, 2500);

    if (reduceMotion) {
        placePhotos(0, true);
    } else {
        requestAnimationFrame(photoLoop);
    }

}

// The seesaw: each photo's hanging length follows a slow wave whose phase runs across the screen,
// so the left side is low while the right side is high, then they gradually swap.
function placePhotos(seconds, force) {

    if (!force && !birthdayScene.classList.contains("visible")) return;

    const TAU = Math.PI * 2;

    photoItems.forEach(photo => {

        if (photo.el.classList.contains("held")) return;

        const phase = Math.PI * photo.x;
        const length = (photo.base + 4 * Math.sin(TAU * seconds / 14 + phase)) * innerHeight / 100;
        const swingAngle = (1.5 + (2 - photo.depth) * 0.5) * Math.sin(TAU * seconds / 6.5 + phase * 2);
        const drift = innerWidth * 0.009 * Math.sin(TAU * seconds / 23 + phase);

        photo.el.style.transform = "translateX(" + drift.toFixed(1) + "px)";
        photo.swing.style.transform = "rotate(" + swingAngle.toFixed(2) + "deg)";
        photo.string.style.transform = "scaleY(" + (length / 100).toFixed(3) + ")";
        photo.frame.style.transform = "translateY(" + length.toFixed(1) + "px)";

    });

}

function photoLoop(now) {
    placePhotos(now / 1000, false);
    requestAnimationFrame(photoLoop);
}

addEventListener("resize", () => {
    photoItems.forEach(photo => {
        photo.el.style.setProperty("--w", photoWidth(photo.depth).toFixed(0) + "px");
    });
    if (reduceMotion && photoSkyBuilt) placePhotos(0, true);
});

async function popPhoto(item, id, width, height) {

    if (photoPopBusy) return;
    photoPopBusy = true;

    const frame = item.querySelector(".frame");
    const swing = item.querySelector(".swing");

    // Where the small photo is right now, and how far it is tilted.
    const rect = frame.getBoundingClientRect();
    const matrix = new DOMMatrix(getComputedStyle(swing).transform);
    const angle = Math.atan2(matrix.b, matrix.a) * 180 / Math.PI;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    // The big version shows the whole photo, never cropped.
    const pad = 8, bottom = 26, ratio = height / width;
    const imgWidth = Math.min(innerWidth * 0.9 - pad * 2, (innerHeight * 0.8 - pad - bottom) / ratio);
    const popWidth = imgWidth + pad * 2;
    const popHeight = imgWidth * ratio + pad + bottom;

    const pop = document.createElement("div");
    pop.className = "photo-pop";
    pop.style.width = popWidth + "px";
    pop.style.left = (innerWidth - popWidth) / 2 + "px";
    pop.style.top = (innerHeight - popHeight) / 2 + "px";

    const img = new Image();
    img.alt = "";
    img.src = "images/birthday/large/" + id + ".jpg";
    img.style.width = imgWidth + "px";
    img.style.height = imgWidth * ratio + "px";
    pop.appendChild(img);

    try { await img.decode(); } catch (error) { /* shows when it has loaded */ }

    document.body.appendChild(pop);

    const small = "translate(" + (cx - innerWidth / 2) + "px," + (cy - innerHeight / 2) + "px) rotate(" +
                  angle + "deg) scale(" + (rect.width / popWidth) + ")";
    const big = "translate(0,0) rotate(0deg) scale(1)";

    item.classList.add("held");              // the small photo waits in place
    photoBackdrop.classList.add("on");

    await pop.animate(
        [{ transform: small, opacity: 0.2 }, { transform: big, opacity: 1 }],
        { duration: 550, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }
    ).finished;

    // Stay big for 2 seconds (or until the dark background is tapped).
    await Promise.race([wait(2000), new Promise(resolve => { photoBackdrop.onclick = resolve; })]);
    photoBackdrop.onclick = null;
    photoBackdrop.classList.remove("on");

    await pop.animate(
        [{ transform: big, opacity: 1 }, { transform: small, opacity: 0.2 }],
        { duration: 500, easing: "ease-in", fill: "forwards" }
    ).finished;

    pop.remove();
    item.classList.remove("held");           // and it floats again
    photoPopBusy = false;

}


/* 11b. BIRTHDAY JOURNEY: wishes from the wizarding world, fireworks and the photo gallery */

const wizardWishes = [
    { name: "Harry", symbol: "⚡", color: "#c9302c",
      text: "Happy Birthday, Dharshini! Every great adventure needs good people beside it, and today the whole castle is celebrating you. May this year bring you courage when you need it and magic when you least expect it." },
    { name: "Hermione", symbol: "✎", color: "#b8912e",
      text: "Happy Birthday, Dharshini! I looked through every book in the library, and they all agree: you deserve a brilliant year. Keep believing in your dreams, work hard, and please remember to enjoy the cake." },
    { name: "Ron", symbol: "♞", color: "#d9531e",
      text: "Happy Birthday, Dharshini! Brilliant day for it. I'm told there is a lot of food. I hope your year is full of good friends, good laughs and an unreasonable amount of dessert." },
    { name: "Hagrid", symbol: "⚷", color: "#7a4a24",
      text: "Happy Birthday, Dharshini! Ye deserve a proper celebration, so I've brought a very large cake. Well, most of it. I may have tested a corner. Have a wonderful year!" },
    { name: "Luna", symbol: "☾", color: "#4f82d6",
      text: "Happy Birthday, Dharshini! The stars on the ceiling told me today is special, and I believe them. I hope your new year feels as bright as they do." }
];

const wishLetters = document.getElementById("wishLetters");
const letterRow = document.getElementById("letterRow");
const wishProgress = document.getElementById("wishProgress");
const finale = document.getElementById("finale");
const galleryButton = document.getElementById("galleryButton");
const wishModal = document.getElementById("wishModal");
const wishPaper = document.getElementById("wishPaper");
const wishEmblem = document.getElementById("wishEmblem");
const wishFrom = document.getElementById("wishFrom");
const wishText = document.getElementById("wishText");
const wishClose = document.getElementById("wishClose");
const gallery = document.getElementById("gallery");
const galleryPhoto = document.getElementById("galleryPhoto");
const galleryCount = document.getElementById("galleryCount");

let lettersTimer = null;
let typingTimer = null;
let currentWish = -1;
let finaleUnlocked = false;
const wishesRead = new Set();

// Great Hall: floating candles in the background of the birthday page.
const hallCandles = document.getElementById("hallCandles");
for (let i = 0; i < 14; i++) {
    const candle = document.createElement("span");
    candle.className = "fcandle";
    candle.style.left = (4 + Math.random() * 92) + "%";
    candle.style.top = (3 + Math.random() * 50) + "%";
    candle.style.setProperty("--d", (4 + Math.random() * 4).toFixed(1) + "s");
    candle.style.setProperty("--dl", (-Math.random() * 6).toFixed(1) + "s");
    hallCandles.appendChild(candle);
}

// The golden snitch sparkles when tapped.
document.getElementById("snitch").addEventListener("click", () => {
    const box = document.querySelector(".snitch-ball").getBoundingClientRect();
    burstSparks(box.left + box.width / 2, box.top + box.height / 2, 18, 100);
});

function updateWishProgress() {
    wishProgress.textContent = wishesRead.size + " OF " + wizardWishes.length + " WISHES READ";
}

// One envelope per wizard.
wizardWishes.forEach((wish, index) => {
    const envelope = document.createElement("button");
    envelope.type = "button";
    envelope.className = "letter-envelope";
    envelope.style.setProperty("--n", index);
    envelope.setAttribute("aria-label", "Open the letter from " + wish.name);
    envelope.innerHTML =
        '<span class="env-flap"></span>' +
        '<span class="env-seal" style="--c:' + wish.color + '">' + wish.symbol + '</span>' +
        '<span class="env-name">' + wish.name.toUpperCase() + '</span>';
    envelope.addEventListener("click", () => openWish(index));
    letterRow.appendChild(envelope);
});
updateWishProgress();

function openWish(index) {

    const wish = wizardWishes[index];
    currentWish = index;

    wishEmblem.textContent = wish.symbol;
    wishEmblem.style.setProperty("--c", wish.color);
    wishFrom.textContent = "FROM " + wish.name.toUpperCase();
    wishText.textContent = "";

    wishModal.classList.add("open");
    wishModal.setAttribute("aria-hidden", "false");

    // The letter writes itself, one letter at a time.
    clearInterval(typingTimer);
    let shown = 0;
    typingTimer = setInterval(() => {
        shown++;
        wishText.textContent = wish.text.slice(0, shown);
        if (shown >= wish.text.length) finishWish();
    }, 34);

}

function finishWish() {

    clearInterval(typingTimer);
    typingTimer = null;
    if (currentWish < 0) return;

    wishText.textContent = wizardWishes[currentWish].text;
    wishesRead.add(currentWish);
    letterRow.children[currentWish].classList.add("read");
    updateWishProgress();

}

function closeWishModal() {

    if (!wishModal.classList.contains("open")) return;
    if (typingTimer) finishWish();                       // closing counts as having read it

    wishModal.classList.remove("open");
    wishModal.setAttribute("aria-hidden", "true");
    currentWish = -1;

    if (wishesRead.size === wizardWishes.length && !finaleUnlocked) {
        finaleUnlocked = true;
        setTimeout(unlockFinale, 700);
    }

}

wishPaper.addEventListener("click", () => { if (typingTimer) finishWish(); });   // tap to show the whole letter
wishClose.addEventListener("click", event => { event.stopPropagation(); closeWishModal(); });
wishModal.addEventListener("click", event => { if (event.target === wishModal) closeWishModal(); });

function unlockFinale() {
    finale.classList.add("open");
    launchFireworks();
    setTimeout(() => finale.scrollIntoView({ behavior: "smooth", block: "center" }), 600);
}


/* Fireworks */

const fireworksCanvas = document.getElementById("fireworks");
const fireworksContext = fireworksCanvas.getContext("2d");
const fireworkColors = ["#ff4b5c", "#ffd36e", "#5aa9ff", "#4be08a", "#ffffff", "#ff9a3c"];
let fireworkParticles = [];
let fireworkFrame = 0;

function fireworkBurst(x, y) {
    const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    for (let i = 0; i < 80; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 5;
        fireworkParticles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 70 + Math.random() * 40, age: 0, color });
    }
}

function fireworkLoop() {

    const ctx = fireworksContext;
    ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
    ctx.globalCompositeOperation = "lighter";

    fireworkParticles = fireworkParticles.filter(p => p.age < p.life);
    fireworkParticles.forEach(p => {
        p.age++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.vx *= 0.985;
        ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;

    if (fireworkParticles.length) {
        fireworkFrame = requestAnimationFrame(fireworkLoop);
    } else {
        fireworkFrame = 0;
        ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
    }

}

function launchFireworks() {

    fireworksCanvas.width = innerWidth;
    fireworksCanvas.height = innerHeight;

    for (let i = 0; i < 9; i++) {
        setTimeout(() => {
            fireworkBurst(innerWidth * (0.12 + Math.random() * 0.76), innerHeight * (0.12 + Math.random() * 0.4));
            if (!fireworkFrame) fireworkFrame = requestAnimationFrame(fireworkLoop);
        }, i * 420);
    }

}


/* Photo gallery: every photo shown big, one after another */

let galleryIndex = 0;
let galleryTimer = null;
let galleryToken = 0;

async function showGalleryPhoto(index) {

    const count = birthdayPhotos.length;
    const token = ++galleryToken;
    galleryIndex = ((index % count) + count) % count;

    galleryPhoto.classList.remove("in");

    const next = new Image();
    next.src = "images/birthday/large/" + birthdayPhotos[galleryIndex][0] + ".jpg";
    try { await next.decode(); } catch (error) { /* shown when loaded */ }
    await wait(350);
    if (token !== galleryToken) return;

    galleryPhoto.src = next.src;
    galleryPhoto.classList.add("in");
    galleryCount.textContent = (galleryIndex + 1) + " / " + count;

}

function startGalleryTimer() {
    clearInterval(galleryTimer);
    galleryTimer = setInterval(() => {
        if (galleryIndex >= birthdayPhotos.length - 1) {
            closeGallery(true);                          // the last photo has been seen
        } else {
            showGalleryPhoto(galleryIndex + 1);
        }
    }, 4200);
}

function openGallery() {
    gallery.classList.add("open");
    gallery.setAttribute("aria-hidden", "false");
    showGalleryPhoto(0);
    startGalleryTimer();
}

function closeGallery(finished) {

    clearInterval(galleryTimer);
    galleryTimer = null;
    galleryToken++;

    if (!gallery.classList.contains("open")) return;
    gallery.classList.remove("open");
    gallery.setAttribute("aria-hidden", "true");

    if (finished) {
        finale.classList.add("done");
        launchFireworks();
        setTimeout(() => finale.scrollIntoView({ behavior: "smooth", block: "center" }), 500);
    }

}

galleryButton.addEventListener("click", openGallery);
document.getElementById("galleryClose").addEventListener("click", () => closeGallery(false));
document.getElementById("galleryNext").addEventListener("click", () => { showGalleryPhoto(galleryIndex + 1); startGalleryTimer(); });
document.getElementById("galleryPrev").addEventListener("click", () => { showGalleryPhoto(galleryIndex - 1); startGalleryTimer(); });

addEventListener("keydown", event => {
    if (event.key === "Escape") { closeWishModal(); closeGallery(false); }
    if (gallery.classList.contains("open")) {
        if (event.key === "ArrowRight") { showGalleryPhoto(galleryIndex + 1); startGalleryTimer(); }
        if (event.key === "ArrowLeft") { showGalleryPhoto(galleryIndex - 1); startGalleryTimer(); }
    }
});


// Start the birthday page from the beginning every time it opens.
function resetBirthdayJourney() {

    clearTimeout(lettersTimer);
    clearInterval(typingTimer);
    typingTimer = null;

    wishesRead.clear();
    finaleUnlocked = false;
    Array.from(letterRow.children).forEach(envelope => envelope.classList.remove("read"));
    updateWishProgress();

    wishLetters.classList.remove("show");
    finale.classList.remove("open", "done");
    closeWishModal();
    closeGallery(false);

}


/* 12. RETURN BUTTONS */

[memoryBack, aboutBack, birthdayBack].forEach(button => {
    button.addEventListener("click", () => {
        showScene(worldScene);
        setActiveNav(null);
    });
});


// "Next Page" buttons: Memories -> About Her -> Birthday
document.getElementById("memoryNext").addEventListener("click", openAboutChapter);
document.getElementById("aboutNext").addEventListener("click", openBirthdayCelebration);


/* 13. CHAPTER HALL CARDS */

chapterCards.forEach(card => {
    card.addEventListener("click", () => {
        const chapter = card.dataset.chapter;
        if (chapter === "memories") openMemoryArchive();
        if (chapter === "about") openAboutChapter();
        if (chapter === "birthday") openBirthdayCelebration();
    });
});


/* 14. MAIN NAVIGATION */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        const page = link.dataset.page;

        if (page === "home") {

            showScene(null);

            welcomeScreen.style.display = "flex";
            invitation.classList.remove("opening");
            openButton.disabled = false;
            seal.style.transform = "";

            birthdayScene.classList.remove("wish-made");
            birthdayMessage.classList.remove("revealed");

            setActiveNav("home");
            startOwlArrival();     // defined in owl-intro.js
            return;

        }

        if (page === "memories") openMemoryArchive();
        if (page === "about") openAboutChapter();
        if (page === "birthday") openBirthdayCelebration();

    });

});

// The Hogwarts logo returns home.
document.querySelector(".nav-logo").addEventListener("click", event => {
    event.preventDefault();
    document.querySelector('[data-page="home"]').click();
});


/* 15. MUSIC: the background song, and the birthday song on the birthday page */

const backgroundMusic = document.getElementById("backgroundMusic");
const birthdayMusic = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

const MUSIC_VOLUME = 0.35;
const BIRTHDAY_VOLUME = 0.7;

const fadeTimers = new Map();

function fadeAudio(audio, targetVolume, duration, onComplete) {

    clearInterval(fadeTimers.get(audio));

    const startVolume = audio.volume;
    const difference = targetVolume - startVolume;
    const startTime = Date.now();

    const timer = setInterval(() => {

        const progress = Math.min((Date.now() - startTime) / duration, 1);
        audio.volume = startVolume + difference * progress;

        if (progress >= 1) {
            clearInterval(timer);
            fadeTimers.delete(audio);
            if (onComplete) onComplete();
        }

    }, 30);

    fadeTimers.set(audio, timer);

}

function setMusicButton(playing) {
    musicButton.textContent = playing ? "Ⅱ" : "♫";
    musicButton.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    musicButton.classList.toggle("music-playing", playing);
}

let inBirthday = false;
let backgroundWasPlaying = false;
let birthdayPaused = false;

backgroundMusic.volume = 0;
birthdayMusic.volume = 0;
birthdayMusic.addEventListener("ended", () => { if (inBirthday) setMusicButton(false); });

// The music button controls whichever song belongs to the current page.
musicButton.addEventListener("click", async () => {

    const track = inBirthday ? birthdayMusic : backgroundMusic;
    const volume = inBirthday ? BIRTHDAY_VOLUME : MUSIC_VOLUME;

    if (track.paused) {

        try {
            await track.play();
            fadeAudio(track, volume, 2000);
            setMusicButton(true);
            if (inBirthday) birthdayPaused = false;
        } catch (error) {
            console.error("Music could not be played:", error);
            showNotice("Unable to play the music. Please check the audio file.");
        }

    } else {

        fadeAudio(track, 0, 1200, () => {
            track.pause();
            setMusicButton(false);
        });
        if (inBirthday) birthdayPaused = true;

    }

});

function resumeBackgroundMusic() {

    if (!backgroundWasPlaying) {
        setMusicButton(false);
        return;
    }

    backgroundMusic.play()
        .then(() => {
            fadeAudio(backgroundMusic, MUSIC_VOLUME, 2000);
            setMusicButton(true);
        })
        .catch(() => setMusicButton(false));

}

// Called when the birthday page opens (this always follows a tap, so the browser allows sound).
function startBirthdaySong() {

    if (inBirthday) return;
    inBirthday = true;
    birthdayPaused = false;

    backgroundWasPlaying = !backgroundMusic.paused;
    if (backgroundWasPlaying) {
        fadeAudio(backgroundMusic, 0, 1500, () => backgroundMusic.pause());
    }

    try { birthdayMusic.currentTime = 0; } catch (error) { /* starts from the beginning anyway */ }

    const begin = () => {
        birthdayMusic.play()
            .then(() => {
                fadeAudio(birthdayMusic, BIRTHDAY_VOLUME, 3000);
                setMusicButton(true);
            })
            .catch(error => {
                if (error && error.name === "NotAllowedError") {
                    // The browser wanted a touch first: start the song on the next touch of the page.
                    birthdayScene.addEventListener("pointerdown", () => {
                        if (inBirthday && birthdayMusic.paused && !birthdayPaused) begin();
                    }, { once: true });
                } else {
                    // The song file was not found: carry on with the background music.
                    inBirthday = false;
                    resumeBackgroundMusic();
                }
            });
    };

    begin();

}

function stopBirthdaySong() {

    if (!inBirthday) return;
    inBirthday = false;

    fadeAudio(birthdayMusic, 0, 1500, () => birthdayMusic.pause());
    resumeBackgroundMusic();

}
