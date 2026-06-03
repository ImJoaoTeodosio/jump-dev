const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const scoreEl = document.getElementById('score');
const gameOverScreen = document.getElementById('gameOver');

let isJumping = false;
let score = 0;
let gameRunning = true;

/* PULO */
const jump = () => {

    if (isJumping || !gameRunning) return;

    isJumping = true;

    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
        isJumping = false;
    }, 500);
};

document.addEventListener('keydown', jump);

/* LOOP DO JOGO */
const loop = setInterval(() => {

    if (!gameRunning) return;

    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    /* COLISÃO */
    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {

        gameRunning = false;

        pipe.style.animation = 'none';
        pipe.style.left = pipePosition + 'px';

        mario.style.animation = 'none';
        mario.style.bottom = marioPosition + 'px';

        mario.src = './img/game-over.png';
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        gameOverScreen.style.display = 'flex';

        clearInterval(loop);
        return;
    }

    /* SCORE */
    score++;
    scoreEl.innerText = Math.floor(score / 10);

}, 10);

/* RESTART */
function restartGame() {
    location.reload();
}