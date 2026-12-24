
import { Game } from "./game.js";

const game = new Game();

const stageSelect = document.getElementById("stage-select");
const stage1Button = document.getElementById("stage1-button");
const stage2Button = document.getElementById("stage2-button");

const resultSelect = document.getElementById("result-select");
const retryButton = document.getElementById("retry-button");
const stageSelectButton = document.getElementById("stage-select-button");

// 結果画面を表示
game.onResult = () => {
    resultSelect.style.display = "flex";
};

// ステージ選択
stage1Button.addEventListener("click", () => {
    stageSelect.style.display = "none";
    resultSelect.style.display = "none";
    game.start(1);
});

stage2Button.addEventListener("click", () => {
    stageSelect.style.display = "none";
    resultSelect.style.display = "none";
    game.start(2);
});

// もう一度プレイ
retryButton.addEventListener("click", () => {
    resultSelect.style.display = "none";
    game.restart();
});

// ステージ選択へ戻る
stageSelectButton.addEventListener("click", () => {
    resultSelect.style.display = "none";
    stageSelect.style.display = "flex";
});
