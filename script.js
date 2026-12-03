// ==========================================
// A LITTLE BIRTHDAY SURPRISE
// Made with love for ICUTT ♡
// ==========================================


// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const openingPage = document.getElementById("openingPage");
const letterPage = document.getElementById("letterPage");
const memoriesPage = document.getElementById("memoriesPage");
const cakePage = document.getElementById("cakePage");
const finalPage = document.getElementById("finalPage");

const openLetterButton = document.getElementById("openLetterButton");
const revealLetterButton = document.getElementById("revealLetterButton");
const memoriesButton = document.getElementById("memoriesButton");
const cakeButton = document.getElementById("cakeButton");
const blowButton = document.getElementById("blowButton");
const surpriseButton = document.getElementById("surpriseButton");
const restartButton = document.getElementById("restartButton");

const letterContent = document.querySelector(".letter-content");
const letterEnvelope = document.getElementById("letterEnvelope");

const memoryVideo = document.getElementById("memoryVideo");

const wishMessage = document.getElementById("wishMessage");

const birthdayMusic = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");


// ==========================================
// 2. PAGE NAVIGATION
// ==========================================

function showPage(page) {

    // Stop video when leaving its page
    if (page !== memoriesPage && memoryVideo) {
        memoryVideo.pause();
    }

    const allPages = document.querySelectorAll(".page");

    allPages.forEach(function(item) {
        item.classList.remove("active");
    });

    page.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ==========================================
// 3. MUSIC ON / OFF
// ==========================================

async function playMusic() {

    try {

        await birthdayMusic.play();

        musicButton.textContent = "♫ Music ON";

        musicButton.setAttribute("aria-pressed", "true");

    } catch (error) {

        musicButton.textContent = "♫ Music OFF";

        musicButton.setAttribute("aria-pressed", "false");

        console.warn("Music tidak dapat diputar:", error);

    }

}

function pauseMusic() {

    birthdayMusic.pause();

    musicButton.textContent = "♫ Music OFF";

    musicButton.setAttribute("aria-pressed", "false");

}

musicButton.addEventListener("click", function() {

    if (birthdayMusic.paused) {
        playMusic();
    } else {
        pauseMusic();
    }

});


// ==========================================
// 4. OPENING COVER
// ==========================================

openLetterButton.addEventListener("click", function() {

    showPage(letterPage);

    if (birthdayMusic.paused) {
        playMusic();
    }

    createConfetti(15);

});


// ==========================================
// 5. OPEN THE LETTER
// ==========================================

revealLetterButton.addEventListener("click", function() {

    letterContent.classList.remove("is-hidden");

    letterEnvelope.textContent = "💗";

    revealLetterButton.textContent =
        "A Letter Just for You ♡";

    revealLetterButton.disabled = true;

    revealLetterButton.setAttribute("aria-expanded", "true");

    memoriesButton.hidden = false;

    createConfetti(25);

});


// ==========================================
// 6. GO TO MEMORIES PAGE
// ==========================================

memoriesButton.addEventListener("click", function() {

    showPage(memoriesPage);

});


// ==========================================
// 7. VIDEO PLAYBACK
// ==========================================

memoryVideo.addEventListener("play", function() {

    // Avoid music overlapping with video audio
    if (!birthdayMusic.paused) {
        pauseMusic();
    }

});

memoryVideo.addEventListener("ended", function() {

    createConfetti(25);

});


// ==========================================
// 8. GO TO BIRTHDAY CAKE
// ==========================================

cakeButton.addEventListener("click", function() {

    showPage(cakePage);

});


// ==========================================
// 9. BLOW THE CANDLES
// ==========================================

blowButton.addEventListener("click", function() {

    const flames = document.querySelectorAll(".flame");

    flames.forEach(function(flame) {

        flame.style.display = "none";

    });

    wishMessage.textContent =
        "Yayyy! Your wish has been sent to the universe! ♡";

    blowButton.hidden = true;

    surpriseButton.hidden = false;

    createConfetti(45);

});


// ==========================================
// 10. LAST SURPRISE
// ==========================================

surpriseButton.addEventListener("click", function() {

    showPage(finalPage);

    createConfetti(120);

});


// ==========================================
// 11. CONFETTI ANIMATION
// ==========================================

function createConfetti(amount) {

    const colors = [
        "#ff8fab",
        "#ffc2d1",
        "#f9c74f",
        "#cdb4db",
        "#a8dadc",
        "#ffb703",
        "#f4a7bb"
    ];

    const decorations = [
        "♥",
        "✦",
        "♡",
        "✧",
        "✿"
    ];

    for (let i = 0; i < amount; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti-piece");

        confetti.textContent =
            decorations[
                Math.floor(Math.random() * decorations.length)
            ];

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.fontSize =
            (Math.random() * 15 + 12) + "px";

        confetti.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        confetti.style.animationDelay =
            (Math.random() * 0.8) + "s";

        document.body.appendChild(confetti);

        setTimeout(function() {
            confetti.remove();
        }, 6000);

    }

}


// ==========================================
// 12. RESTART THE BIRTHDAY EXPERIENCE
// ==========================================

restartButton.addEventListener("click", function() {

    showPage(openingPage);

    // Reset letter
    letterContent.classList.add("is-hidden");

    letterEnvelope.textContent = "💌";

    revealLetterButton.textContent =
        "Open My Little Letter 💌";

    revealLetterButton.disabled = false;

    revealLetterButton.setAttribute("aria-expanded", "false");

    memoriesButton.hidden = true;

    // Reset video
    memoryVideo.pause();
    memoryVideo.currentTime = 0;

    // Reset candles
    const flames = document.querySelectorAll(".flame");

    flames.forEach(function(flame) {
        flame.style.display = "block";
    });

    // Reset cake
    blowButton.hidden = false;
    surpriseButton.hidden = true;

    wishMessage.textContent =
        "Make your wish come true, Sunshine! ♡";

    // Remove remaining confetti
    document.querySelectorAll(".confetti-piece").forEach(function(item) {
        item.remove();
    });

});


// ==========================================
// 13. WELCOME
// ==========================================

console.log(
    "Happy 20th Birthday, Icutt! " +
    "Keep shining, my Sunshine! ♡"
);
