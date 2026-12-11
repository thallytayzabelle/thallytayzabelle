const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
 
const scoreElement = document.getElementById("score");
const recordElement = document.getElementById("record");
const phaseElement = document.getElementById("phase");
const powerStatus = document.getElementById("powerStatus");
 
const overlay = document.getElementById("overlay");
const message = document.getElementById("message");
const description = document.getElementById("description");
const startBtn = document.getElementById("startBtn");
 
const pauseBtn = document.getElementById("pauseBtn");
const soundBtn = document.getElementById("soundBtn");
const phaseAlert = document.getElementById("phaseAlert");
 
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");
 
let player;
let obstacles = [];
let particles = [];
let powerUps = [];
 
let score = 0;
let phase = 1;
 
let record = Number(localStorage.getItem("recordeDesvie")) || 0;
 
let gameRunning = false;
let gamePaused = false;
let soundEnabled = true;
 
let animationId;
let frame = 0;
let shield = false;
let audioContext;
 
const keys = {
    left: false,
    right: false
};
 
recordElement.textContent = record;
 
// SISTEMA DE SOM
function playSound(frequency, duration = 0.12, type = "sine") {
 
    if (!soundEnabled) return;
 
    try {
 
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
 
        if (audioContext.state === "suspended") {
            audioContext.resume();
        }
 
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
 
        oscillator.type = type;
        oscillator.frequency.value = frequency;
 
        gain.gain.setValueAtTime(0.12, audioContext.currentTime);
 
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + duration
        );
 
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
 
        oscillator.start();
        oscillator.stop(audioContext.currentTime + duration);
 
    } catch (error) {
        console.log("Áudio indisponível.");
    }
}
 
// JOGADOR
function createPlayer() {
 
    return {
        x: 170,
        y: 440,
        width: 40,
        height: 40,
        speed: 5
    };
 
}
 
// INICIAR JOGO
function startGame() {
 
    cancelAnimationFrame(animationId);
 
    player = createPlayer();
 
    obstacles = [];
    particles = [];
    powerUps = [];
 
    score = 0;
    phase = 1;
    frame = 0;
    shield = false;
 
    scoreElement.textContent = score;
    phaseElement.textContent = phase;
 
    updatePowerStatus();
 
    keys.left = false;
    keys.right = false;
 
    gameRunning = true;
    gamePaused = false;
 
    overlay.style.display = "none";
 
    pauseBtn.disabled = false;
    pauseBtn.textContent = "❚❚ PAUSAR";
 
    gameLoop();
 
}
 
// PAUSAR
function togglePause() {
 
    if (!gameRunning) return;
 
    gamePaused = !gamePaused;
 
    keys.left = false;
    keys.right = false;
 
    if (gamePaused) {
 
        cancelAnimationFrame(animationId);
 
        message.textContent = "Jogo pausado";
        description.textContent = "Sua partida está esperando por você.";
 
        startBtn.textContent = "CONTINUAR JOGO";
 
        pauseBtn.textContent = "▶ CONTINUAR";
 
        overlay.style.display = "flex";
 
    } else {
 
        overlay.style.display = "none";
 
        pauseBtn.textContent = "❚❚ PAUSAR";
 
        gameLoop();
 
    }
 
}
 
// JOGADOR VISUAL
function drawPlayer() {
 
    ctx.save();
 
    ctx.fillStyle = shield ? "#48aaff" : "#39f5b2";
 
    ctx.shadowColor = shield ? "#48aaff" : "#39f5b2";
    ctx.shadowBlur = shield ? 25 : 15;
 
    // Corpo do jogador
    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );
 
    // Detalhe central
    ctx.fillStyle = "#ffffff";
 
    ctx.fillRect(
        player.x + 16,
        player.y + 8,
        8,
        24
    );
 
    // Escudo visual
    if (shield) {
 
        ctx.beginPath();
 
        ctx.arc(
            player.x + 20,
            player.y + 20,
            30,
            0,
            Math.PI * 2
        );
 
        ctx.strokeStyle = "#48aaff";
        ctx.lineWidth = 3;
        ctx.stroke();
 
    }
 
    ctx.restore();
 
}
 
// CRIAR OBSTÁCULOS
function createObstacle() {
 
    const size = 25 + Math.random() * 15;
 
    const types = ["square", "circle", "triangle"];
 
    const type = types[Math.floor(Math.random() * types.length)];
 
    const special = phase % 5 === 0;
 
    obstacles.push({
 
        x: Math.random() * (canvas.width - size),
        y: -size,
 
        width: size,
        height: size,
 
        type: type,
 
        speed: 2.5 + phase * 0.45 + Math.random() * 1.2,
 
        special: special
 
    });
 
}
 
// DESENHAR OBSTÁCULOS
function drawObstacles() {
 
    obstacles.forEach(obstacle => {
 
        ctx.save();
 
        ctx.fillStyle = obstacle.special ? "#ffbd4a" : "#ff4d6d";
 
        ctx.shadowColor = obstacle.special ? "#ffbd4a" : "#ff4d6d";
        ctx.shadowBlur = 13;
 
        ctx.beginPath();
 
        if (obstacle.type === "circle") {
 
            ctx.arc(
                obstacle.x + obstacle.width / 2,
                obstacle.y + obstacle.height / 2,
                obstacle.width / 2,
                0,
                Math.PI * 2
            );
 
        } else if (obstacle.type === "triangle") {
 
            ctx.moveTo(obstacle.x + obstacle.width / 2, obstacle.y);
 
            ctx.lineTo(
                obstacle.x + obstacle.width,
                obstacle.y + obstacle.height
            );
 
            ctx.lineTo(
                obstacle.x,
                obstacle.y + obstacle.height
            );
 
            ctx.closePath();
 
        } else {
 
            ctx.rect(
                obstacle.x,
                obstacle.y,
                obstacle.width,
                obstacle.height
            );
 
        }
 
        ctx.fill();
        ctx.restore();
 
        obstacle.y += obstacle.speed;
 
    });
 
}
 
// MOVIMENTAÇÃO
function movePlayer() {
 
    if (keys.left && player.x > 0) {
        player.x -= player.speed;
    }
 
    if (keys.right && player.x + player.width < canvas.width) {
        player.x += player.speed;
    }
 
}
 
// PARTÍCULAS
function createParticles(x, y, color) {
 
    for (let i = 0; i < 14; i++) {
 
        particles.push({
 
            x: x,
            y: y,
 
            speedX: (Math.random() - 0.5) * 6,
            speedY: (Math.random() - 0.5) * 6,
 
            life: 30,
 
            color: color
 
        });
 
    }
 
}
 
function updateParticles() {
 
    particles.forEach(particle => {
 
        particle.x += particle.speedX;
        particle.y += particle.speedY;
 
        particle.life--;
 
    });
 
    particles = particles.filter(particle => particle.life > 0);
 
}
 
function drawParticles() {
 
    particles.forEach(particle => {
 
        ctx.globalAlpha = particle.life / 30;
 
        ctx.fillStyle = particle.color;
 
        ctx.fillRect(
            particle.x,
            particle.y,
            4,
            4
        );
 
    });
 
    ctx.globalAlpha = 1;
 
}
 
// PODER ESPECIAL: ESCUDO
function createPowerUp() {
 
    if (powerUps.length > 0) return;
 
    powerUps.push({
 
        x: 20 + Math.random() * (canvas.width - 40),
        y: -25,
        size: 25,
        speed: 2.5
 
    });
 
}
 
function drawPowerUps() {
 
    powerUps.forEach(power => {
 
        ctx.save();
 
        ctx.fillStyle = "#48aaff";
        ctx.shadowColor = "#48aaff";
        ctx.shadowBlur = 20;
 
        ctx.beginPath();
 
        ctx.arc(
            power.x,
            power.y,
            power.size / 2,
            0,
            Math.PI * 2
        );
 
        ctx.fill();
 
        ctx.fillStyle = "#ffffff";
        ctx.font = "16px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
 
        ctx.fillText("S", power.x, power.y);
 
        ctx.restore();
 
        power.y += power.speed;
 
    });
 
}
 
function updatePowerStatus() {
 
    powerStatus.textContent = shield
        ? "🛡️ ESCUDO: ATIVO"
        : "🛡️ ESCUDO: DESATIVADO";
 
    powerStatus.style.color = shield ? "#48aaff" : "#8998ad";
 
}
 
// VERIFICAR COLETA DO ESCUDO
function checkPowerUp() {
 
    powerUps = powerUps.filter(power => {
 
        const dx = player.x + player.width / 2 - power.x;
        const dy = player.y + player.height / 2 - power.y;
 
        const distance = Math.sqrt(dx * dx + dy * dy);
 
        if (distance < 32) {
 
            shield = true;
 
            updatePowerStatus();
 
            createParticles(power.x, power.y, "#48aaff");
 
            playSound(950, 0.25);
 
            return false;
 
        }
 
        return power.y < canvas.height + 30;
 
    });
 
}
 
// COLISÃO
function checkCollision() {
 
    for (let i = obstacles.length - 1; i >= 0; i--) {
 
        const obstacle = obstacles[i];
 
        const collision =
 
            player.x < obstacle.x + obstacle.width &&
            player.x + player.width > obstacle.x &&
            player.y < obstacle.y + obstacle.height &&
            player.y + player.height > obstacle.y;
 
        if (collision) {
 
            if (shield) {
 
                shield = false;
 
                updatePowerStatus();
 
                createParticles(
                    obstacle.x + obstacle.width / 2,
                    obstacle.y + obstacle.height / 2,
                    "#48aaff"
                );
 
                obstacles.splice(i, 1);
 
                playSound(450, 0.2);
 
                continue;
 
            }
 
            endGame();
 
            return;
 
        }
 
    }
 
}
 
// FASES
function updateScore() {
 
    if (frame % 8 !== 0) return;
 
    score++;
 
    scoreElement.textContent = score;
 
    const newPhase = Math.floor(score / 100) + 1;
 
    if (newPhase > phase) {
 
        phase = newPhase;
 
        phaseElement.textContent = phase;
 
        showPhaseAlert();
 
        playSound(850, 0.3);
 
    }
 
}
 
function showPhaseAlert() {
 
    phaseAlert.textContent = phase % 5 === 0
        ? "FASE ESPECIAL " + phase
        : "FASE " + phase;
 
    phaseAlert.classList.remove("show");
 
    void phaseAlert.offsetWidth;
 
    phaseAlert.classList.add("show");
 
}
 
// ATUALIZAR OBSTÁCULOS
function updateObstacles() {
 
    obstacles = obstacles.filter(
        obstacle => obstacle.y < canvas.height + 50
    );
 
    const spawnInterval = Math.max(
        17,
        48 - (phase - 1) * 3
    );
 
    if (frame % spawnInterval === 0) {
 
        createObstacle();
 
        // Nas fases especiais aparecem mais obstáculos
        if (phase % 5 === 0 && Math.random() > 0.5) {
            createObstacle();
        }
 
    }
 
}
 
// ATUALIZAR PODERES
function updatePowerUps() {
 
    if (frame % 650 === 0) {
 
        createPowerUp();
 
    }
 
}
 
// FUNDO
function drawBackground() {
 
    ctx.clearRect(0, 0, canvas.width, canvas.height);
 
    ctx.strokeStyle = "rgba(57,245,178,0.08)";
    ctx.lineWidth = 1;
 
    for (let x = 0; x < canvas.width; x += 40) {
 
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
 
    }
 
    for (let y = 0; y < canvas.height; y += 40) {
 
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

// LOOP PRINCIPAL
function gameLoop() {
 
    if (!gameRunning || gamePaused) return;
 
    frame++;
 
    drawBackground();
 
    movePlayer();
 
    drawPlayer();
 
    drawObstacles();
 
    drawPowerUps();
 
    updateParticles();
 
    drawParticles();
 
    updateObstacles();
 
    updatePowerUps();
 
    checkPowerUp();
 
    updateScore();
 
    checkCollision();
 
    if (gameRunning && !gamePaused) {
 
        animationId = requestAnimationFrame(gameLoop);
 
    }
 
}
 
// FIM DE JOGO
function endGame() {
 
    gameRunning = false;
    gamePaused = false;
 
    cancelAnimationFrame(animationId);
 
    keys.left = false;
    keys.right = false;
 
    playSound(130, 0.5, "sawtooth");
 
    const newRecord = score > record;
 
    if (newRecord) {
 
        record = score;
 
        localStorage.setItem("recordeDesvie", record);
 
        recordElement.textContent = record;
 
    }
 
    message.textContent = newRecord
        ? "NOVO RECORDE!"
        : "FIM DE JOGO!";
 
    description.textContent =
        "Pontuação: " + score +
        " | Fase alcançada: " + phase +
        (newRecord ? " | Você bateu seu recorde!" : " | Tente novamente!");
 
    startBtn.textContent = "JOGAR NOVAMENTE";
 
    overlay.style.display = "flex";
 
    pauseBtn.disabled = true;
    pauseBtn.textContent = "❚❚ PAUSAR";
 
}
 
// SOM
function toggleSound() {
 
    soundEnabled = !soundEnabled;
 
    soundBtn.textContent = soundEnabled
        ? "🔊 SOM LIGADO"
        : "🔇 SOM DESLIGADO";
 
    if (soundEnabled) {
        playSound(600);
    }
 
}
 
// EVENTOS
startBtn.addEventListener("click", function() {
 
    if (gamePaused) {
        togglePause();
    } else {
        startGame();
    }
 
});
 
pauseBtn.addEventListener("click", togglePause);
 
soundBtn.addEventListener("click", toggleSound);
 
// TECLADO
document.addEventListener("keydown", function(event) {
 
    if (event.key === "ArrowLeft") {
        keys.left = true;
        event.preventDefault();
    }
 
    if (event.key === "ArrowRight") {
        keys.right = true;
        event.preventDefault();
    }
 
});
 
document.addEventListener("keyup", function(event) {
 
    if (event.key === "ArrowLeft") {
        keys.left = false;
    }
 
    if (event.key === "ArrowRight") {
        keys.right = false;
    }
 
});
 
// CELULAR
leftBtn.addEventListener("pointerdown", function(event) {
 
    event.preventDefault();
    keys.left = true;
 
});
 
rightBtn.addEventListener("pointerdown", function(event) {
 
    event.preventDefault();
    keys.right = true;
 
});
 
function releaseButtons() {
 
    keys.left = false;
    keys.right = false;
 
}
 
document.addEventListener("pointerup", releaseButtons);
document.addEventListener("pointercancel", releaseButtons);
 
leftBtn.addEventListener("pointerleave", releaseButtons);
rightBtn.addEventListener("pointerleave", releaseButtons);
 
// TELA INICIAL
drawBackground();