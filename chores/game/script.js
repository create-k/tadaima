// let score = 0;
// const scoreDisplay = document.getElementById('score');
// const clickBtn = document.getElementById('clickBtn');

// clickBtn.addEventListener('click', () => {
//     score++;
//     scoreDisplay.textContent = score;
// });


const STORAGE_KEY = 'otetsudai_score_v1';
const MAX_SCORE = 20; // 何回でコップがいっぱい（100%）になるかの目安

const scoreDisplay = document.getElementById('score');
const clickBtn = document.getElementById('clickBtn');
const juiceEl = document.getElementById('juice');

// 保存されたスコアを読み込む（なければ 0）
function loadScore() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved !== null ? parseInt(saved, 10) : 0;
        return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
    } catch (e) {
        return 0;
    }
}

// スコアをブラウザに保存する
function saveScore(value) {
    try {
        localStorage.setItem(STORAGE_KEY, String(value));
    } catch (e) {
        // プライベートブラウズ等で保存できない場合もエラーで止まらないようにする
    }
}

// 数字とコップのジュース量を画面に反映する
function renderState(currentScore) {
    scoreDisplay.textContent = currentScore;

    if (juiceEl) {
        // 満タンを超えたときは、何周目か分かるようにループ表示にする例
        const remainder = currentScore % MAX_SCORE;
        const percentage = (currentScore > 0 && remainder === 0)
            ? 100
            : (remainder / MAX_SCORE) * 100;

        juiceEl.style.height = `${percentage}%`;
    }
}

let score = loadScore();
renderState(score);

clickBtn.addEventListener('click', () => {
    score++;
    saveScore(score);
    renderState(score);
});