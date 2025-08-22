const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let score = 0;
let lives = 3;

const turret = {
  x: canvas.width / 2,
  y: canvas.height - 40,
  width: 40,
  height: 20,
  cooldown: 0
};

let bullets = [];
let meteors = [];

// Shoot bullet
function shoot() {
  if (turret.cooldown <= 0) {
    bullets.push({ x: turret.x, y: turret.y, radius: 5, speed: 6 });
    turret.cooldown = 15; // shorter cooldown for responsiveness
  }
}

// Spawn meteors
function spawnMeteor() {
  const size = Math.random() * 20 + 20;
  meteors.push({
    x: Math.random() * (canvas.width - size),
    y: -size,
    radius: size,
    speed: Math.random() * 2 + 1
  });
}

// Update game
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw turret
  ctx.fillStyle = "cyan";
  ctx.fillRect(turret.x - turret.width / 2, turret.y, turret.width, turret.height);

  // Update bullets
  bullets = bullets.filter(b => b.y > 0);
  bullets.forEach(b => {
    b.y -= b.speed;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    ctx.fillStyle = "yellow";
    ctx.fill();
  });

  // Update meteors
  meteors = meteors.filter(m => m.y < canvas.height + m.radius);
  meteors.forEach(m => {
    m.y += m.speed;
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
    ctx.fillStyle = "brown";
    ctx.fill();
  });

  // Collision detection
  bullets.forEach((b, bi) => {
    meteors.forEach((m, mi) => {
      const dx = b.x - m.x;
      const dy = b.y - m.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < b.radius + m.radius) {
        bullets.splice(bi, 1);
        meteors.splice(mi, 1);
        score += 10;
      }
    });
  });

  // Turret cooldown
  if (turret.cooldown > 0) turret.cooldown--;

  // Update scoreboard
  document.getElementById("scoreBoard").innerText = `Score: ${score} | Lives: ${lives}`;

  // Check lives
  meteors.forEach(m => {
    if (m.y >= canvas.height) {
      lives--;
      meteors = meteors.filter(mm => mm !== m);
      if (lives <= 0) gameOver();
    }
  });
}

function gameOver() {
  alert("Game Over! Final Score: " + score);
  document.location.reload();
}

// Controls
document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft" && turret.x > 30) turret.x -= 20;
  if (e.key === "ArrowRight" && turret.x < canvas.width - 30) turret.x += 20;
  if (e.key === " " || e.key === "Space" || e.code === "Space") shoot();
});

// Spawn meteors regularly
setInterval(spawnMeteor, 1500);

// Game loop
function loop() {
  update();
  requestAnimationFrame(loop);
}
loop();
