/* =========================
   TIME TRAVEL
========================= */

function startGame() {

    const timeScreen = document.getElementById("timeTravel");
    const display = document.getElementById("timeDisplay");

    timeScreen.classList.add("active");

    let currentDate = new Date("April 1, 2026");
    const targetDate = new Date("April 1, 2024");

    const interval = setInterval(() => {

        currentDate.setDate(currentDate.getDate() - 5);
        display.innerText = currentDate.toDateString();

        if (currentDate <= targetDate) {
            clearInterval(interval);

            setTimeout(() => {
                timeScreen.classList.remove("active");
                createBoard(); // 👈 start game AFTER travel
            }, 1500);
        }

    }, 80);
}


/* =========================
   FLOATING HEARTS
========================= */

const heartsContainer = document.querySelector(".hearts");

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💗";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 400);


/* =========================
   CARD GAME SYSTEM
========================= */

const secretSentence = ["Here", "is", "your", "gift..."];
let revealedWords = [];

function createBoard() {

    const board = document.getElementById("board");
    board.innerHTML = "";

    for (let i = 0; i < 8; i++) {

        const card = document.createElement("div");
        card.classList.add("card");
        card.innerText = "🎁";

        card.addEventListener("click", () => flipCard(card));

        board.appendChild(card);
    }
}

function flipCard(card) {

    if (card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    // reveal word step-by-step
    if (revealedWords.length < secretSentence.length) {

        const word = secretSentence[revealedWords.length];
        revealedWords.push(word);

        card.innerText = "💌";

        document.getElementById("sentenceText").innerText =
            revealedWords.join(" ");
            // when sentence complete → show gift
if (revealedWords.length === secretSentence.length) {

    setTimeout(showGiftScene, 1200);
}
    } else {
        card.innerText = "💗 Cute Message!";
    }
}
function showGiftScene() {

    const giftScene = document.getElementById("giftScene");
    const dragon = document.querySelector(".dragon");

    giftScene.classList.add("active");

    // reveal cat after gift appears
    setTimeout(() => {
        dragon.classList.add("show");
    }, 1500);
    // start ending after cat reveal
setTimeout(startEndingScene, 4500);
}
function startEndingScene() {

    const ending = document.getElementById("endingScene");
    ending.classList.add("active");

    typeText("hii gamer.....❤️");
}

function typeText(text) {

    const element = document.getElementById("endingText");
    element.innerText = "";

    let i = 0;

    const typing = setInterval(() => {
        element.innerText += text[i];
        i++;

        if (i >= text.length) {
            clearInterval(typing);
        }

    }, 120); // typing speed
}