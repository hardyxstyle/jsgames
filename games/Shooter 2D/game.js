// Game variables
let playerX, playerY, playerWidth, playerHeight;
let lasers, enemies, boss, points, lives, level, enemySpeed, laserSpeed, gameRunning;
let powerUps, activePowerUp, powerUpTimer, bossHealth;

function drawText(text, x, y, color = "white", font = "20px Arial") {
    context.font = font;
    context.fillStyle = color;
    context.fillText(text, x, y);
}

// Initialize the game
function init() {
    playerWidth = 60;
    playerHeight = 20;
    playerX = 370;
    playerY = 550;
    lasers = [];
    enemies = [];
    boss = null;
    points = 0;
    lives = 3;
    level = 1;
    enemySpeed = 1.5;
    laserSpeed = 10;
    gameRunning = true;
    activePowerUp = null;
    bossHealth = 0;

    for (let i = 0; i < 3; i++) {
        spawnEnemy();
    }
}

function spawnEnemy() {
    const x = Math.random() * (800 - 30);
    const y = -Math.random() * 500;
    enemies.push({ x, y, width: 40, height: 40 });
}

function update() {
    if (!gameRunning) return;

    lasers = lasers.filter((laser) => laser.y > 0);
    lasers.forEach((laser) => {
        laser.y -= laserSpeed;
    });

    for (let i = enemies.length - 1; i >= 0; i--) {
        const enemy = enemies[i];
        enemy.y += enemySpeed;
        if (
            enemy.x < playerX + playerWidth &&
            enemy.x + enemy.width > playerX &&
            enemy.y < playerY + playerHeight &&
            enemy.y + enemy.height > playerY
        ) {
            lives--;
            enemies.splice(i, 1);
            continue;
        }
        if (enemy.y > 600) {
            lives--;
            enemies.splice(i, 1);
        }
    }


    if (boss) {
        boss.x += boss.speedX;
        if (boss.x < 0 || boss.x + boss.width > 800) {
            boss.speedX *= -1;
        }
        if (Math.random() < 0.02) {
            lasers.push({
                x: boss.x + boss.width / 2 - 5,
                y: boss.y + boss.height,
                width: 10,
                height: 20,
                isEnemy: true,
            });
        }
    }

    for (let i = lasers.length - 1; i >= 0; i--) {
        const laser = lasers[i];
        if (!laser.isEnemy) {
            for (let j = enemies.length - 1; j >= 0; j--) {
                const enemy = enemies[j];
                if (
                    laser.x < enemy.x + enemy.width &&
                    laser.x + laser.width > enemy.x &&
                    laser.y < enemy.y + enemy.height &&
                    laser.y + laser.height > enemy.y
                ) {
                    points += activePowerUp === "doublePoints" ? 20 : 10;
                    enemies.splice(j, 1);
                    lasers.splice(i, 1);
                    spawnEnemy();
                    break;
                }
            }
            if (
                boss &&
                laser.x < boss.x + boss.width &&
                laser.x + laser.width > boss.x &&
                laser.y < boss.y + boss.height &&
                laser.y + laser.height > boss.y
            ) {
                bossHealth--;
                lasers.splice(i, 1);
                if (bossHealth <= 0) {
                    boss = null;
                    points += 100;
                }
            }
        } else {
            if (
                laser.x < playerX + playerWidth &&
                laser.x + laser.width > playerX &&
                laser.y + laser.height > playerY &&
                laser.y < playerY + playerHeight
            ) {
                lives--;
                lasers.splice(i, 1);
            }
        }
    }

    
    while (enemies.length < 3 && !boss) {
        spawnEnemy();
    }

    if (activePowerUp) {
        powerUpTimer--;
        if (powerUpTimer <= 0) {
            activePowerUp = null;
        }
    }

    if (lives <= 0) {
        gameRunning = false;
        console.log("Game Over! Final Score:", points);
    }
}

function activatePowerUp(type) {
    activePowerUp = type;
    powerUpTimer = 500;
    if (type === "shield") {
        console.log("Shield activated!");
    } else if (type === "doublePoints") {
        console.log("Double Points activated!");
    }
}

function draw() {
    drawImage(backField, 0, 0, 800, 600);
    drawImage(playerShip1_blue, playerX, playerY, playerWidth, playerHeight);
    lasers.forEach((laser) => {
        drawImage(laser.isEnemy ? laserRed[0] : laserBlue[0], laser.x, laser.y, laser.width, laser.height);
    });
    enemies.forEach((enemy) => {
        drawImage(enemyRed1, enemy.x, enemy.y, enemy.width, enemy.height);
    });
    
    if (boss) {
        drawImage(enemyBlack5, boss.x, boss.y, boss.width, boss.height);
        drawText(`Boss Health: ${bossHealth}`, 300, 30, "red", "20px Arial");
    }
    drawText(`Points: ${points}`, 20, 30, "white", "20px Arial");
    drawText(`Lives: ${lives}`, 20, 60, "red", "20px Arial");
    drawText(`Level: ${level}`, 20, 90, "yellow", "20px Arial");
    if (activePowerUp) {
        drawText(`Power-Up: ${activePowerUp}`, 20, 120, "green", "20px Arial");
    }
    if (!gameRunning) {
        drawText("GAME OVER!", 250, 300, "red", "40px Arial");
        drawText(`Final Score: ${points}`, 250, 350, "white", "30px Arial");
    }
}

function keyup(key) {
    if (key === 37) playerX -= 50;
    if (key === 39) playerX += 50;
    if (key === 32) {
        lasers.push({
            x: playerX + playerWidth / 2 - 5,
            y: playerY,
            width: 10,
            height: 20,
        });
    }
    if (playerX < 0) playerX = 0;
    if (playerX + playerWidth > 800) playerX = 800 - playerWidth;
}
