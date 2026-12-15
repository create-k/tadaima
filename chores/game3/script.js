const STORAGE_KEY = 'otetsudai_grand_score_v1';
const MAX_SCORE = 20;
const MILESTONE_STEP = 20; // 何回ごとにセリフを出すか

const GRAND_LINES = [
    'あら、気持ちいいねえ。ありがとうね。',
    '肩が軽くなってきたよ。ゆっくりでいいからね。',
    'いつも気にかけてくれて、本当にうれしいよ。',
    'ほっとするねえ。お茶でも飲もうか。'
];

const scoreDisplay = document.getElementById('score');
const meterFill = document.getElementById('meterFill');
const grandBtn = document.getElementById('grandBtn');
const grandHandImg = document.getElementById('grandHandImg');
const grandSpeech = document.getElementById('grandSpeech');

let speechTimerId = null;

function loadScore() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved !== null ? parseInt(saved, 10) : 0;
        return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
    } catch (e) {
        return 0;
    }
}

function saveScore(value) {
    try {
        localStorage.setItem(STORAGE_KEY, String(value));
    } catch (e) {}
}

function renderState(currentScore) {
    if (scoreDisplay) {
        scoreDisplay.textContent = currentScore;
    }

    if (meterFill) {
        const remainder = currentScore % MAX_SCORE;
        const percentage = (currentScore > 0 && remainder === 0)
            ? 100
            : (remainder / MAX_SCORE) * 100;
        meterFill.style.width = `${percentage}%`;
    }
}

function playTapAnimation() {
    if (!grandHandImg) return;
    grandHandImg.classList.remove('is-tapping');
    void grandHandImg.offsetWidth;
    grandHandImg.classList.add('is-tapping');
}

function showMilestoneSpeech(currentScore) {
    if (!grandSpeech) return;

    const milestoneIndex = Math.floor(currentScore / MILESTONE_STEP) - 1;
    const line = GRAND_LINES[milestoneIndex % GRAND_LINES.length];

    grandSpeech.textContent = line;
    grandSpeech.classList.add('is-visible');

    if (speechTimerId !== null) {
        clearTimeout(speechTimerId);
    }

    speechTimerId = setTimeout(() => {
        grandSpeech.classList.remove('is-visible');
    }, 3200);
}

let score = loadScore();
renderState(score);

grandBtn?.addEventListener('click', () => {
    score++;
    saveScore(score);
    renderState(score);
    playTapAnimation();

    if (score > 0 && score % MILESTONE_STEP === 0) {
        showMilestoneSpeech(score);
    }
});