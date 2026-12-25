// The assertion tools and app files for testing.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { JSDOM } from "jsdom";

// Load the HTML and JS for the game.
const html = readFileSync("site/index.html", "utf8");
const script = readFileSync("site/script.js", "utf8");

const choices = ["rock", "paper", "scissors"];
const wins = { rock: "scissors", paper: "rock", scissors: "paper" };

// Opens a fresh game in a pretend browser.
function loadGame() {
    const { window } = new JSDOM(html, { runScripts: "outside-only" });
    window.setTimeout = (callback) => callback();
    window.eval(script);

    const find = (selector) => window.document.querySelector(selector);

// Returns an object with methods to play the game and check the score.
    return {
        find,
        play(human, computer) {
            window.Math.random = () => (choices.indexOf(computer) + 0.3) / 3;
            find(`#${human}Btn`).click();
        },
        score() {
            return `${find("#humanScore").textContent}:${find("#computerScore").textContent}`;
        }
    };
}

// Try every choice against every other choice.
for (const human of choices) {
    for (const computer of choices) {
        let expected = "0:1";
        if (human === computer) expected = "0:0";
        if (wins[human] === computer) expected = "1:0";

        test(`${human} against ${computer} scores ${expected}`, () => {
            const game = loadGame();
            game.play(human, computer);
            assert.equal(game.score(), expected);
        });
    }
}

// Test that the game ends at 3 points and can be restarted.
test("the game ends at 3 points and can be restarted", () => {
    const game = loadGame();

    // Win 3 rounds
    for (let round = 1; round <= 3; round++) {
        game.play("rock", "scissors");
    }
    assert.equal(game.score(), "3:0");
    assert.equal(game.find("#result").textContent, "Congratulations! You won!");

    // A 4th round must not count
    game.play("rock", "scissors");
    assert.equal(game.score(), "3:0");

    // Play Again starts over
    game.find("#againBtn").click();
    assert.equal(game.score(), "0:0");

    // and the game can be played again
    game.play("rock", "scissors");
    assert.equal(game.score(), "1:0");
});