document.addEventListener("DOMContentLoaded", () => {

    const board = document.getElementById("game-board");
    const timerEl = document.getElementById("timer");
    const movesEl = document.getElementById("moves");
    const victoryScreen = document.getElementById("victory-screen");
    const finalTime = document.getElementById("final-time");
    const finalMoves = document.getElementById("final-moves");
    const restartBtn = document.getElementById("restart-btn");

    // sons
    const flipSound = new Audio("sounds/flip.mp3");
    const matchSound = new Audio("sounds/match.mp3");

    const images = [
        "images/img1.jpg",
        "images/img2.jpg",
        "images/img3.jpg",
        "images/img4.jpg",
        "images/img5.jpg",
        "images/img6.jpg",
        "images/img7.jpg",
        "images/img8.jpg",
        "images/img9.jpg",
        "images/img10.jpg"
    ];

    let cards = [];
    let firstCard = null;
    let secondCard = null;
    let lockBoard = false;
    let matches = 0;
    let moves = 0;
    let time = 0;
    let timerInterval = null;

    function startGame() {
        victoryScreen.classList.add("hidden"); // 🔑 garantia absoluta

        board.innerHTML = "";
        cards = [...images, ...images];
        firstCard = null;
        secondCard = null;
        lockBoard = false;
        matches = 0;
        moves = 0;
        time = 0;

        movesEl.textContent = 0;
        timerEl.textContent = 0;

        cards.sort(() => Math.random() - 0.5);

        cards.forEach(src => {
            const card = document.createElement("div");
            card.className = "card";

            const inner = document.createElement("div");
            inner.className = "card-inner";

            const front = document.createElement("div");
            front.className = "card-front";

            const back = document.createElement("div");
            back.className = "card-back";

            const img = document.createElement("img");
            img.src = src;

            back.appendChild(img);
            inner.append(front, back);
            card.appendChild(inner);
            board.appendChild(card);

            card.addEventListener("click", () => flipCard(card));
        });

        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            time++;
            timerEl.textContent = time;
        }, 1000);
    }

    function flipCard(card) {
        if (lockBoard || card === firstCard || card.classList.contains("matched")) return;

        card.classList.add("flipped");
        flipSound.currentTime = 0;
        flipSound.play();

        if (!firstCard) {
            firstCard = card;
            return;
        }

        secondCard = card;
        moves++;
        movesEl.textContent = moves;

        checkMatch();
    }

    function checkMatch() {
        const img1 = firstCard.querySelector("img").src;
        const img2 = secondCard.querySelector("img").src;

        if (img1 === img2) {
            firstCard.classList.add("matched");
            secondCard.classList.add("matched");
            matchSound.currentTime = 0;
            matchSound.play();
            matches++;
            resetTurn();

            if (matches === images.length) endGame();
        } else {
            lockBoard = true;
            setTimeout(() => {
                firstCard.classList.remove("flipped");
                secondCard.classList.remove("flipped");
                resetTurn();
            }, 1000);
        }
    }

    function resetTurn() {
        [firstCard, secondCard] = [null, null];
        lockBoard = false;
    }

    function endGame() {
        clearInterval(timerInterval);
        finalTime.textContent = time;
        finalMoves.textContent = moves;
        victoryScreen.classList.remove("hidden");
    }

    restartBtn.addEventListener("click", startGame);
    startGame();
});
