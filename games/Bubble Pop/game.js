// Game Variables
let bubbles = [];
let points = 0;
let lives = 5;
let gameRunning = true;
let explosions = [];
let spawnRate = 1000; // Initial spawn rate in milliseconds

// Sound Effects
let popSound = new Audio("pop.mp3");
let bombSound = new Audio("bomb.mp3"); // Sound for clicking a bomb

// Initialize the game
function init() {
    bubbles = [];
    points = 0;
    lives = 5;
    gameRunning = true;
    spawnRate = 1000;

    // Start spawning bubbles
    setInterval(() => {
        if (gameRunning) spawnBubble();
    }, spawnRate);

    // Gradually increase difficulty
    setInterval(() => {
        if (gameRunning && spawnRate > 300) spawnRate -= 50; // Faster spawn rate
    }, 5000); // Adjust difficulty every 5 seconds
}

// Spawn a new bubble
function spawnBubble() {
    const radius = Math.random() * 30 + 20; // Random size
    const x = Math.random() * (800 - radius * 2) + radius; // Random horizontal position
    const y = 600; // Start at the bottom
    const speed = Math.random() * 2 + 1 + points / 100; // Increase speed with score
    const colors = ["red", "blue", "green", "yellow", "purple", "gold", "black"];
    const color = colors[Math.floor(Math.random() * colors.length)]; // Random color

    // Determine bubble type based on color
    let type = "normal";
    if (color === "gold") type = "gold"; // Golden bubbles grant bonus points
    if (color === "black") type = "bomb"; // Black bubbles are bombs

    bubbles.push({ x, y, radius, speed, color, type });
}

// Update the game state
function update() {
    if (!gameRunning) return;

    // Move bubbles
    bubbles.forEach((bubble, index) => {
        bubble.y -= bubble.speed;

        // Remove bubble if it reaches the top
        if (bubble.y + bubble.radius < 0 && bubble.type === "normal") {
            lives--;
            bubbles.splice(index, 1);
        }
    });

    // Game over condition
    if (lives <= 0) {
        gameRunning = false;
        console.log("Game Over! Final Score:", points);
    }
}

// Draw the game
function draw() {
    drawImage(backField, 0, 0, 800, 600);

    // Draw bubbles
    bubbles.forEach((bubble) => {
        drawCircle(bubble.x, bubble.y, bubble.radius, bubble.color);
    });

    // Draw explosions
    drawExplosions();

    // Display points and lives
    drawText(`Points: ${points}`, 20, 30, "white", "20px Arial");
    drawText(`Lives: ${lives}`, 20, 60, "red", "20px Arial");

    // Game over screen
    if (!gameRunning) {
        drawText("GAME OVER!", 250, 300, "red", "40px Arial");
        drawText(`Final Score: ${points}`, 250, 350, "white", "30px Arial");
        drawText("Press 'R' to Restart", 250, 400, "yellow", "20px Arial");
    }
}

// Trigger explosion or handle special bubbles when a bubble is popped
function mousedown() {
    bubbles.forEach((bubble, index) => {
        const dx = mouseX - bubble.x;
        const dy = mouseY - bubble.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < bubble.radius) {
            if (bubble.type === "gold") {
                points += Math.floor(bubble.radius * 2); // Golden bubbles grant double points
            } else if (bubble.type === "bomb") {
                lives--; // Bombs reduce a life
                bombSound.play(); // Play bomb sound
            } else {
                points += Math.floor(bubble.radius); // Normal bubbles grant points based on size
            }

            if (bubble.type !== "bomb") popSound.play(); // Play pop sound for non-bomb bubbles

            // Add explosion effect
            explosions.push({ x: bubble.x, y: bubble.y, radius: bubble.radius, frames: 20 });

            bubbles.splice(index, 1); // Remove bubble
        }
    });
}

// Draw explosions
function drawExplosions() {
    explosions.forEach((explosion, index) => {
        // Draw expanding circle
        drawCircle(explosion.x, explosion.y, explosion.radius, "rgba(255, 255, 255, 0.5)");
        explosion.radius += 2; // Expand
        explosion.frames--;

        // Remove explosion when animation is done
        if (explosion.frames <= 0) {
            explosions.splice(index, 1);
        }
    });
}

// Restart the game
function keydown(key) {
    if (!gameRunning && key === 82) { // 'R' key to restart
        init();
    }
}

// Utility function: Draw a circle
function drawCircle(x, y, radius, color) {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fillStyle = color;
    context.fill();
    context.closePath();
}

// Utility function: Draw text
function drawText(text, x, y, color = "white", font = "20px Arial") {
    context.font = font;
    context.fillStyle = color;
    context.fillText(text, x, y);
}
