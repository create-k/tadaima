const STORAGE_KEY = 'otetsudai_tea_score_v1';
const MAX_SCORE = 20; // 横グラフが100%になる目安（満杯回数）
const FILL_DURATION_MS = 3000; // 満杯になるまでの長押し時間（ミリ秒：2000 = 2秒）

// 空（0）〜満杯（最後）までの画像一覧（枚数に合わせて調整してください）
const TEA_IMAGES = [
    '../../images/tea0.svg',
    '../../images/tea3.svg',
    '../../images/tea4.svg'
];

const TEA_STAGE_CLASSES = ['tea-0', 'tea-1', 'tea-2', 'tea-3'];

const scoreDisplay = document.getElementById('score');
const meterFill = document.getElementById('meterFill');
const teaBtn = document.getElementById('teaBtn');
const teaImg = document.getElementById('teaImg');

let isPouring = false;
let isResetting = false;
let pourStartTime = 0;
let accumulatedPourMs = 0;
let rafId = null;

function setTeaStageClass(idx) {
    if (!teaImg) return;
    teaImg.classList.remove(...TEA_STAGE_CLASSES);
    if (TEA_STAGE_CLASSES[idx]) {
        teaImg.classList.add(TEA_STAGE_CLASSES[idx]);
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

function renderMeter(currentScore) {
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

function updateCupVisual(progress) {
    if (!teaImg) return;
    const clamped = Math.max(0, Math.min(1, progress));
    const maxIdx = TEA_IMAGES.length - 1;
    const idx = Math.min(maxIdx, Math.floor(clamped * TEA_IMAGES.length));

    teaImg.src = TEA_IMAGES[idx];
    setTeaStageClass(idx);
}

function handleCupFull() {
    isPouring = false;
    isResetting = true;
    accumulatedPourMs = 0;

    if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
    }

    updateCupVisual(1);

    score++;
    saveScore(score);
    renderMeter(score);

    setTimeout(() => {
        updateCupVisual(0);
        teaImg?.classList.remove('is-dropping');
        void teaImg?.offsetWidth;
        teaImg?.classList.add('is-dropping');

        setTimeout(() => {
            teaImg?.classList.remove('is-dropping');
            isResetting = false;
        }, 550);
    }, 300);
}

function pourLoop(now) {
    if (!isPouring || isResetting) return;

    const elapsed = accumulatedPourMs + (now - pourStartTime);
    const progress = elapsed / FILL_DURATION_MS;

    if (progress >= 1) {
        handleCupFull();
        return;
    }

    updateCupVisual(progress);
    rafId = requestAnimationFrame(pourLoop);
}

function startPouring(e) {
    e.preventDefault();
    if (isResetting || isPouring) return;

    isPouring = true;
    pourStartTime = performance.now();
    rafId = requestAnimationFrame(pourLoop);
}

function stopPouring() {
    if (!isPouring) return;

    isPouring = false;
    accumulatedPourMs += performance.now() - pourStartTime;

    if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
    }
}

let score = loadScore();
renderMeter(score);
updateCupVisual(0);

teaBtn?.addEventListener('pointerdown', startPouring);
window.addEventListener('pointerup', stopPouring);
window.addEventListener('pointercancel', stopPouring);
teaBtn?.addEventListener('pointerleave', stopPouring);