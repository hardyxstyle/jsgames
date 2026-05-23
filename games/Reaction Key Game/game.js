// === Reaction Key Game (финална версия с комбо, нива, ранкове, high score) === //

let currentKey = "";
let score = 0;
let highScore = localStorage.getItem("highScore") ? parseInt(localStorage.getItem("highScore")) : 0;
let timeLeft = 60;
let gameRunning = false;
let timer;
let keyDisplayCooldown = 0;
let keyOptions = ["A","B","C","D","E","F","G","H","J","K","L","N","M","Q","R","S","T","U","W","Y","Z"];
let combo = 1;
let feedbackText = "";
let feedbackColor = "white";
let feedbackCooldown = 0;
let answered = false;
let level = 1;
let correctCount = 0;

let correctSound = new Audio("sounds/correct.mp3");
let wrongSound = new Audio("sounds/wrong.mp3");
let bgMusic = new Audio("sounds/bg.mp3");

document.addEventListener("keydown", function (event) {
    handleKey(event.key);
});

function init() {
    score = 0;
    timeLeft = 60;
    combo = 1;
    level = 1;
    correctCount = 0;
    answered = false;
    gameRunning = true;
    nextKey();
    bgMusic.loop = true;
    bgMusic.volume = 0.4;
    bgMusic.play();

    timer = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
            gameRunning = false;
            clearInterval(timer);

            // Записване на high score
            if (score > highScore) {
                highScore = score;
                localStorage.setItem("highScore", highScore);
            }
        }
    }, 1000);
}

function nextKey() {
    currentKey = keyOptions[Math.floor(Math.random() * keyOptions.length)];
    keyDisplayCooldown = Math.max(60, 100 - level * 5);
    answered = false;
}

function update() {
    if (!gameRunning) return;

    if (keyDisplayCooldown > 0) {
        keyDisplayCooldown--;
    } else {
        nextKey();
    }

    if (feedbackCooldown > 0) {
        feedbackCooldown--;
    }
}

function draw() {
    drawRect(0, 0, 800, 600, "#000");

    if (gameRunning) {
        drawText(`Press: ${currentKey}`, 300, 250, "white", "50px Arial");
        drawText(`Score: ${score}`, 20, 40);
        drawText(`High Score: ${highScore}`, 20, 70, "gold", "20px Arial");
        drawText(`Time Left: ${timeLeft}s`, 20, 100);
        drawText(`Combo: x${combo}`, 20, 130, "cyan", "20px Arial");
        drawText(`Level: ${level}`, 700, 40, "lightgreen", "20px Arial");

        if (feedbackCooldown > 0) {
            drawText(feedbackText, 300, 350, feedbackColor, "30px Arial");
        }
    } else {
        drawText("TIME'S UP!", 280, 250, "yellow", "50px Arial");
        drawText(`Final Score: ${score}`, 290, 310, "white", "30px Arial");
        drawText(`Rank: ${getRank(score)}`, 290, 390, "orange", "24px Arial");
        drawText(`High Score: ${highScore}`, 290, 430, "gold", "20px Arial");
        drawText("Press R to Restart", 290, 470, "gray", "20px Arial");
    }
}

function handleKey(key) {
    if (!gameRunning && key.toLowerCase() === "r") {
        init();
        return;
    }

    if (gameRunning && keyDisplayCooldown > 0 && !answered) {
        answered = true;

        if (key.toUpperCase() === currentKey) {
            correctCount++;
            score += 10 * combo;
            combo++;

            if (correctCount % 5 === 0) {
                level++;
            }

            const positive = ["Great!", "Awesome!", "Nice!", "Well done!"];
            feedbackText = positive[Math.floor(Math.random() * positive.length)];
            feedbackColor = "lime";
            feedbackCooldown = 40;

            correctSound.currentTime = 0;
            correctSound.play();
        } else {
            score = Math.max(0, score - 5);
            combo = 1;

            const negative = ["Oops!", "Wrong key!", "Try again!", "Nope!"];
            feedbackText = negative[Math.floor(Math.random() * negative.length)];
            feedbackColor = "red";
            feedbackCooldown = 40;

            wrongSound.currentTime = 0;
            wrongSound.play();
        }
    }
}

function getRank(score) {
    if (score >= 2000) return "🔥 Legend";
    if (score >= 1000) return "🏆 Pro";
    if (score >= 500) return "🎯 Intermediate";
    if (score >= 300)  return "👍 Beginner";
    return "😅 Try Again";
}

function drawText(text, x, y, color = "white", font = "20px Arial") {
    context.font = font;
    context.fillStyle = color;
    context.fillText(text, x, y);
}

function drawRect(x, y, w, h, color) {
    context.fillStyle = color;
    context.fillRect(x, y, w, h);
}
