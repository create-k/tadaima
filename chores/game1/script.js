// let score = 0;
// const scoreDisplay = document.getElementById('score');
// const clickBtn = document.getElementById('clickBtn');

// clickBtn.addEventListener('click', () => {
//     score++;
//     scoreDisplay.textContent = score;
// });


const STORAGE_KEY = 'otetsudai_score_v1';
const MAX_SCORE = 20;

const MIKAN_IMAGES = [
    '../../images/mikan1.svg',
    '../../images/mikan2.svg',
    '../../images/mikan3.svg',
    '../../images/mikan4.svg',
    '../../images/mikan5.svg'
];

const MIKAN_STAGE_CLASSES = ['mikan-1', 'mikan-2', 'mikan-3', 'mikan-4', 'mikan-5'];

const scoreDisplay = document.getElementById('score');
const meterFill = document.getElementById('meterFill');
const mikanBtn = document.getElementById('mikanBtn');
const mikanImg = document.getElementById('mikanImg');

let isResetAnimating = false;
let stageIdx = 0; // ★ 今どの画像（0〜4）を表示しているかを直接管理する

function setMikanStageClass(idx) {
    if (!mikanImg) return;
    mikanImg.classList.remove(...MIKAN_STAGE_CLASSES);
    if (MIKAN_STAGE_CLASSES[idx]) {
        mikanImg.classList.add(MIKAN_STAGE_CLASSES[idx]);
    }
}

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

function renderState(currentScore, currentStageIdx) {
    scoreDisplay.textContent = currentScore;

    if (meterFill) {
        const remainder = currentScore % MAX_SCORE;
        const percentage = (currentScore > 0 && remainder === 0)
            ? 100
            : (remainder / MAX_SCORE) * 100;
        meterFill.style.width = `${percentage}%`;
    }

    if (mikanImg) {
        mikanImg.src = MIKAN_IMAGES[currentStageIdx];
        setMikanStageClass(currentStageIdx);
    }
}

function playCycleResetAnimation() {
    if (!mikanImg) return;
    isResetAnimating = true;

    setTimeout(() => {
        mikanImg.classList.add('is-fading');

        setTimeout(() => {
            // ★ 画像と一緒に stageIdx も 0（mikan1.svg）に戻す
            stageIdx = 0;
            mikanImg.src = MIKAN_IMAGES[0];
            setMikanStageClass(0);
            mikanImg.classList.remove('is-fading');
            mikanImg.classList.remove('is-dropping');

            void mikanImg.offsetWidth;
            mikanImg.classList.add('is-dropping');

            setTimeout(() => {
                mikanImg.classList.remove('is-dropping');
                isResetAnimating = false;
            }, 600);
        }, 480);
    }, 350);
}

let score = loadScore();
// 初回表示は必ず mikan1.svg（stageIdx = 0）からスタート
renderState(score, stageIdx);

mikanBtn?.addEventListener('click', () => {
    if (isResetAnimating) return;

    score++;
    saveScore(score);

    // ★ クリックするたびに必ず 0 → 1 → 2 → 3 → 4 と1つずつ進む
    stageIdx++;
    renderState(score, stageIdx);

    // mikan5.svg（stageIdx === 4）になったらリセットアニメーションへ
    if (stageIdx === MIKAN_IMAGES.length - 1) {
        playCycleResetAnimation();
    }
});