
import { Game } from "./game.js";

const game = new Game();

const stageSelect = document.getElementById("stage-select");
const stage1Button = document.getElementById("stage1-button");
const stage2Button = document.getElementById("stage2-button");

// ステージ選択
stage1Button.addEventListener("click", () => {
    stageSelect.style.display = "none";
    game.start(1);
});

stage2Button.addEventListener("click", () => {
    stageSelect.style.display = "none";
    game.start(2);
});
