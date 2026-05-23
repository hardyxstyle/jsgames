// Game variables
let playerX, playerY, playerWidth, playerHeight, points, lives, level, fallingObjects, speed, gameRunning;
function drawText(text, x, y, color = "white", font = "20px Arial") {
    context.font = font;      // Set the font style and size
    context.fillStyle = color; // Set the color of the text
    context.fillText(text, x, y); // Draw the text at the specified position
}

// Initialize game
function init() {
    playerWidth = 100;
    playerHeight = 20;
    playerX = 350;
    playerY = 550;
    points = 0;
    lives = 3;
    level = 1;
    speed = 2;
    gameRunning = true;

    // Falling objects
    fallingObjects = [];
    for (let i = 0; i < 5; i++) {
        createFallingObject();
    }
}

// Create a new falling object
function createFallingObject() {
    const types = ["coin", "bomb", "heart"]; // Different object types
    const type = types[Math.floor(Math.random() * types.length)];
    const x = Math.random() * (800 - 30); // Random X position
    const y = -Math.random() * 600; // Start above the screen
    fallingObjects.push({ x, y, width: 30, height: 30, type });
}

// Update game state
function update() {
    if (!gameRunning) return;

    // Move falling objects
    fallingObjects.forEach((obj) => {
        obj.y += speed;

        // Check for collision with player
        if (
            obj.x < playerX + playerWidth &&
            obj.x + obj.width > playerX &&
            obj.y < playerY + playerHeight &&
            obj.y + obj.height > playerY
        ) {
            if (obj.type === "coin") {
                points += 10;
            } else if (obj.type === "bomb") {
                lives--;
            } else if (obj.type === "heart" && lives < 5) {
                lives++;
            }
            obj.y = 600; // Remove the object after collision
        }

        // Remove object if it goes off-screen
        if (obj.y > 600) {
            obj.y = -30;
            obj.x = Math.random() * (800 - obj.width);
        }
    });

    // Increase difficulty every 50 points
    if (points >= level * 50) {
        level++;
        speed += 0.5; // Increase speed
        createFallingObject(); // Add more objects
    }

    // Game over condition
    if (lives <= 0) {
        gameRunning = false;
        console.log("Game Over! Final Score:", points);
    }
}

// Draw game elements
function draw() {
    drawImage(backField, 0, 0, 800, 600);

    // Draw player
    drawImage(paddle, playerX, playerY, playerWidth, playerHeight);

    // Draw falling objects
    fallingObjects.forEach((obj) => {
        if (obj.type === "coin") drawImage(gemYellow, obj.x, obj.y, obj.width, obj.height);
        if (obj.type === "bomb") drawImage(bomb, obj.x, obj.y, obj.width, obj.height);
        if (obj.type === "heart") drawImage(heart, obj.x, obj.y, obj.width, obj.height);
    });

    // Display points, lives, and level
    drawText(`Points: ${points}`, 20, 30, "white", "20px Arial");
    drawText(`Lives: ${lives}`, 20, 60, "red", "20px Arial");
    drawText(`Level: ${level}`, 20, 90, "yellow", "20px Arial");

    // Game over screen
    if (!gameRunning) {
        drawText("GAME OVER!", 250, 300, "red", "40px Arial");
        drawText(`Final Score: ${points}`, 250, 350, "white", "30px Arial");
    }
}

// Handle keyboard input
function keydown(key) {
    if (key === 37) playerX -= 30; // Move left
    if (key === 39) playerX += 30; // Move right

    // Prevent going out of bounds
    if (playerX < 0) playerX = 0;
    if (playerX + playerWidth > 800) playerX = 800 - playerWidth;
}
