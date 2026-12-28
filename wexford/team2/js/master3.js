// Manage words
import { WORDS } from "./words3.js";

// Setting game options
const numberOfTries = 7;
let numberOfLetters; // set from the length of the word being guessed
let currentTry = 1;
// Which game of this round we're on, remembered between visits.
// A stored value past the last game means the round is finished.
const storageKey = "wexfordCurrentGameThree";
const lastGame = WORDS.length - 1;
let storedGame = parseInt(localStorage.getItem(storageKey), 10);
if (isNaN(storedGame) || storedGame < 0) storedGame = 0;
const roundFinished = storedGame > lastGame;
var currentGame = roundFinished ? lastGame : storedGame;

let wordToGuess = WORDS[currentGame].toLowerCase();
numberOfLetters = wordToGuess.length;


// Setting game name
const gameName = "Buddhle";
document.title = gameName;
document.getElementById("metaTitle").setAttribute("content", `${gameName} Game`);
document.getElementById("metaDescription").setAttribute("content", `${gameName} Game`);
document.querySelector("header h1").innerHTML = gameName;
document.querySelector("footer .name").innerHTML = gameName;
document.querySelector("footer .year").innerHTML = new Date().getFullYear();
const checkButton = document.querySelector(".check");

// The "go here" link in the footer is the page that follows this round
const nextPage = document.querySelector("footer a").getAttribute("href");
const upper = (words) => words.map((w) => w.toUpperCase()).join(", ");

// Show which game this is and the words found so far
const progress = document.createElement("div");
progress.className = "round-progress";
progress.innerHTML = roundFinished
    ? `<p>Round finished! Your words: <b>${upper(WORDS)}</b></p>`
    : `<p>Game ${currentGame + 1} of ${WORDS.length}</p>` +
      (currentGame > 0 ? `<p>Your words so far: <b>${upper(WORDS.slice(0, currentGame))}</b></p>` : "");
document.querySelector(".game-area").prepend(progress);

const popupAnimations = {
    showClass: { popup: "animate__animated animate__fadeInUp animate__faster" },
    hideClass: { popup: "animate__animated animate__fadeOutDown animate__faster" },
};

function roundDoneHtml() {
    let html = `<p>That's all ${WORDS.length} words! Your words were <span>${upper(WORDS)}</span></p>`;
    if (WORDS.length > 3) html += `<p>Remember to join the last two words together into one!</p>`;
    return html;
}

function goToNextPage() {
    localStorage.setItem(storageKey, lastGame + 1);
    window.location = nextPage;
}

function endGamePopup(won) {
    const wordHtml = won
        ? `<p>You got it, the word was <span>${wordToGuess}</span></p>`
        : `<p>The answer was <span>${wordToGuess}</span></p>`;
    const isLast = currentGame >= lastGame;
    Swal.fire({
        title: won ? "Congratulations !!" : "Whoops :(",
        html: wordHtml + (isLast ? roundDoneHtml() : ""),
        footer: `<a href="https://wordfind.org/dictionary/${wordToGuess}" target="_blank">What does this word mean?</a>`,
        showCancelButton: true,
        cancelButtonColor: "#b00020",
        confirmButtonColor: "#18ba89",
        confirmButtonText: isLast ? "On to the next page" : "Next game",
        customClass: { title: won ? "good" : "bad" },
        ...popupAnimations,
    }).then((result) => {
        if (!result.isConfirmed) return;
        if (isLast) {
            goToNextPage();
        } else {
            localStorage.setItem(storageKey, currentGame + 1);
            window.location.reload();
        }
    });
}

// Coming back to a finished round: offer the next page or a replay
if (roundFinished) {
    window.addEventListener("load", () => {
        Swal.fire({
            title: "Round finished!",
            html: roundDoneHtml(),
            showDenyButton: true,
            confirmButtonColor: "#18ba89",
            denyButtonColor: "#607d8b",
            confirmButtonText: "On to the next page",
            denyButtonText: "Play this round again",
            ...popupAnimations,
        }).then((result) => {
            if (result.isConfirmed) {
                goToNextPage();
            } else if (result.isDenied) {
                localStorage.setItem(storageKey, 0);
                window.location.reload();
            }
        });
    });
}

function generateInput() {
    const inputsContainer = document.querySelector(".inputs");

    // Create rows (number of trials)
    for (let i = 1; i <= numberOfTries; i++) {
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i}`);

        if (i !== 1) tryDiv.classList.add("disabled-inputs");

        // Create inputs (Number of letters in each word)
        for (let j = 1; j <= numberOfLetters; j++) {
            const input = document.createElement("input");
            input.type = "text";
            input.id = `guess-${i}-letter-${j}`;
            input.setAttribute("maxlength", "1");
            tryDiv.appendChild(input);
        }

        inputsContainer.appendChild(tryDiv);
    }

    // Focus on first input in first try element
    inputsContainer.children[0].children[0].focus();

    // Disable all inputs except first one
    document
        .querySelectorAll(".disabled-inputs input")
        .forEach((input) => (input.disabled = true));

    const inputs = document.querySelectorAll("input");
    inputs.forEach((input, index) => {
        input.addEventListener("input", function () {
            // Convert input to uppercase
            this.value = this.value.toUpperCase();

            const nextInput = inputs[index + 1];
            if (nextInput) nextInput.focus();
        });
        input.addEventListener("keydown", function (event) {
            const currentIndex = Array.from(inputs).indexOf(event.target);

            if (event.key === "Tab") event.preventDefault();
            if (event.key === "ArrowRight" || event.key === "Tab") {
                const nextInput = currentIndex + 1;
                if (nextInput < inputs.length) inputs[nextInput].focus();
                if (!inputs[currentIndex].value) {
                    inputs[currentIndex].classList.remove("active");
                }
            }

            if (event.key === "ArrowLeft") {
                const prevInput = currentIndex - 1;
                if (prevInput >= 0) inputs[prevInput].focus();
                if (!inputs[currentIndex].value) {
                    inputs[currentIndex].classList.remove("active");
                }
            }
        });
    });
}

function validateInputs() {
    const inputs = document.querySelectorAll("input:not([disabled])");
    return Array.from(inputs).every((input) => input.value.trim() !== "");
}

function handleGuesses() {
    if (!validateInputs()) return;

    // Checking Word
    let successGuess = true;
    const inputFields = [];
    const guessLetters = [];
    for (let i = 1; i <= numberOfLetters; i++) {
        const inputField = document.querySelector(`#guess-${currentTry}-letter-${i}`);
        inputFields.push(inputField);
        guessLetters.push(inputField.value.toLowerCase());
    }

    // Count the answer's letters that are not already matched in place
    const unmatched = {};
    for (let i = 0; i < numberOfLetters; i++) {
        if (guessLetters[i] !== wordToGuess[i]) {
            unmatched[wordToGuess[i]] = (unmatched[wordToGuess[i]] || 0) + 1;
        }
    }

    for (let i = 0; i < numberOfLetters; i++) {
        const letter = guessLetters[i];
        if (letter === wordToGuess[i]) {
            // Letter is correct and in its place (green first)
            inputFields[i].classList.add("yes-in-place");
        } else if (unmatched[letter] > 0) {
            // Letter is in the word but not here, and the answer still has a copy left
            inputFields[i].classList.add("not-in-place");
            unmatched[letter]--;
            successGuess = false;
        } else {
            // Letter is wrong, or the answer has no more copies of it
            inputFields[i].classList.add("no");
            successGuess = false;
        }
    }

    // Check If User Win Or Lose
    if (successGuess) {
        endGamePopup(true);

        // Add Disabled Class On All Try Divs
        let allTries = document.querySelectorAll(".inputs > div");
        allTries.forEach((tryDiv) => tryDiv.classList.add("disabled-inputs"));

        checkButton.disabled = true;
    } else {
        // Disable wrong previous guess
        document.querySelector(`.try-${currentTry}`).classList.add("disabled-inputs");
        const currentTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
        currentTryInputs.forEach((input) => (input.disabled = true));

        // Move to the next guess (row)
        currentTry++;

        // Enable the next guess
        const nextTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
        nextTryInputs.forEach((input) => (input.disabled = false));

        let newRow = document.querySelector(`.try-${currentTry}`);
        if (newRow) {
            document.querySelector(`.try-${currentTry}`).classList.remove("disabled-inputs");
            newRow.children[0].focus();
        } else {
            checkButton.disabled = true;

            endGamePopup(false);
        }
    }
}

function handleWriting(event) {
    const pressableChars = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12", "Tab", "Home", "End", "Del", "Control", "Shift", "Insert", "Delete", "PageUp", "PageDown", "NumLock", "ScrollLock"];
    if (!pressableChars.includes(event.key)) event.preventDefault();

    const inputs = document.querySelectorAll("input:not([disabled])");
    const currentIndex = Array.from(inputs).indexOf(document.activeElement);
    if (inputs[currentIndex]) inputs[currentIndex].classList.add("active");

    if (event.key === "Backspace") {
        const inputs = document.querySelectorAll("input:not([disabled])");
        const currentIndex = Array.from(inputs).indexOf(document.activeElement);

        if (currentIndex >= 0) {
            const currentInput = inputs[currentIndex];
            const prevInput = inputs[currentIndex - 1];

            if (currentInput.value === "" && prevInput) {
                prevInput.value = "";
                prevInput.focus();
                currentInput.classList.remove("active");
            } else {
                currentInput.value = "";
            }
        }
    }
}

window.addEventListener("load", generateInput);
checkButton.addEventListener("click", handleGuesses);
document.addEventListener("keydown", function (event) {
    handleWriting(event);
    if (event.key === "Enter") {
        event.preventDefault();
        handleGuesses();
    }
});
