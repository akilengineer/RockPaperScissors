// ---------- SETTINGS ----------
const WINNING_SCORE = 5;

const choiceImages = {
    rock: "images/rock.svg",
    paper: "images/paper.svg",
    scissors: "images/scissors.svg"
};

// what each choice wins against
const beats = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper"
};

// ---------- PAGE ELEMENTS ----------
const game = document.querySelector(".game");
const arena = document.querySelector(".arena");
const player = document.querySelector("#player");
const computer = document.querySelector("#computer");
const playerChoiceImg = document.querySelector("#playerChoiceImg");
const computerChoiceImg = document.querySelector("#computerChoiceImg");
const humanScoreText = document.querySelector("#humanScore");
const computerScoreText = document.querySelector("#computerScore");
const result = document.querySelector("#result");
const gameControls = document.querySelector("#gameControls");
const againBtn = document.querySelector("#againBtn");

// ---------- GAME STATE ----------
let humanScore = 0;
let computerScore = 0;
let roundInProgress = false; // true while the hands are shaking
let gameOver = false;

// ---------- CONTROLS ----------
document.querySelector("#rockBtn").addEventListener("click", () => playRound("rock"));
document.querySelector("#paperBtn").addEventListener("click", () => playRound("paper"));
document.querySelector("#scissorsBtn").addEventListener("click", () => playRound("scissors"));
againBtn.addEventListener("click", playAgain);

document.addEventListener("keydown", (event) => {
    // ignore held-down keys and browser shortcuts like Ctrl+R / Cmd+R
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;

    const key = event.key.toLowerCase();
    if (key === "r") playRound("rock");
    if (key === "p") playRound("paper");
    if (key === "s") playRound("scissors");
});

// ---------- GAMEPLAY ----------

// picks a random number from 0-2, which decides what the computer plays
function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    return choices[Math.floor(Math.random() * 3)];
}

// step 1: shake both fists, then reveal the choices
function playRound(humanChoice) {
    if (roundInProgress || gameOver) return;
    roundInProgress = true;

    resetHands();
    result.textContent = "Rock, paper, scissors…";
    arena.classList.add("shaking");
    gameControls.classList.add("waiting");

    setTimeout(() => {
        arena.classList.remove("shaking");
        gameControls.classList.remove("waiting");
        roundInProgress = false;
        showRoundResult(humanChoice, getComputerChoice());
    });
}

// step 2: show the hands and work out who won the round
function showRoundResult(humanChoice, computerChoice) {
    playerChoiceImg.src = choiceImages[humanChoice];
    computerChoiceImg.src = choiceImages[computerChoice];
    playerChoiceImg.alt = `You played ${humanChoice}`;
    computerChoiceImg.alt = `Computer played ${computerChoice}`;

    if (humanChoice === computerChoice) {
        result.textContent = `You both played ${humanChoice}. It's a tie.`;
        return;
    }

    if (beats[humanChoice] === computerChoice) {
        humanScore++;
        player.classList.add("winner");
        computer.classList.add("loser");
        result.textContent = `You win the round: ${humanChoice} beats ${computerChoice}.`;
    } else {
        computerScore++;
        computer.classList.add("winner");
        player.classList.add("loser");
        result.textContent = `You lose the round: ${computerChoice} beats ${humanChoice}.`;
    }

    updateScore();

    if (humanScore === WINNING_SCORE || computerScore === WINNING_SCORE) {
        endGame();
    }
}

function updateScore() {
    humanScoreText.textContent = humanScore;
    computerScoreText.textContent = computerScore;
}

// puts both hands back to a plain fist
function resetHands() {
    player.classList.remove("winner", "loser");
    computer.classList.remove("winner", "loser");
    playerChoiceImg.src = choiceImages.rock;
    computerChoiceImg.src = choiceImages.rock;
    playerChoiceImg.alt = "Your hand";
    computerChoiceImg.alt = "Computer's hand";
}

// runs once either player reaches the winning score
function endGame() {
    gameOver = true;
    game.classList.add("game-over");
    result.textContent = humanScore === WINNING_SCORE
        ? "Congratulations! You won!"
        : "You lost. RIP.";

    gameControls.hidden = true;
    againBtn.hidden = false;
    againBtn.focus(); // so keyboard players can press Enter to restart
}

function playAgain() {
    gameOver = false;
    humanScore = 0;
    computerScore = 0;
    game.classList.remove("game-over");

    updateScore();
    resetHands();
    result.textContent = "Make your move.";

    againBtn.hidden = true;
    gameControls.hidden = false;
}
