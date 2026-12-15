const open = document.querySelector('#btn-open');
const close = document.querySelector('#btn-close');
const menu = document.querySelector('#menu');

// メニュー項目を配列に格納
const items = document.querySelectorAll('.item');

const menuOpen = () => {
    const keyframes = {
        visibility: ['hidden', 'visible'],
        opacity: [0, 1]
    };
    const options = {
        duration: 600,
        easing: 'ease',
        fill: 'forwards',
    };
    menu.animate(keyframes, options);

    // 項目を表示するアニメーション
    items.forEach((item, index) => {
        item.animate({ opacity: [0, 1] }, {
            duration: 600,
            easing: 'ease',
            fill: 'forwards',
            delay: index * 200,
        });
    });
};
open.addEventListener('click', menuOpen);

const menuClose = () => {
    const keyframes = {
        visibility: ['visible', 'hidden'],
        opacity: [1, 0]
    };
    const options = {
        duration: 600,
        easing: 'ease',
        fill: 'forwards',
    };
    menu.animate(keyframes, options);

    items.forEach((item) => {
        item.animate({ opacity: [1, 0] }, {
            duration: 600,
            easing: 'ease',
            fill: 'forwards',
        });
    });
};
close.addEventListener('click', menuClose);

// 最初の一言と表示時間（ミリ秒：2500 = 2.5秒）
const INTRO_DURATION_MS = 2500;
const intro = {
    question: 'おかえり。今日も一日おつかれさま。'
};

// 質問データ（id: 0〜3 の全4問）
const questions = [
    {
        id: 0,
        text: '今はどんなかんじだい？',
        choices: [
            { label: 'のんびりしたい', next: 1 },
            { label: 'ちょっと話したい', next: 1 },
            { label: '気分転換したい', next: 2 }
        ]
    },
    {
        id: 1,
        text: '質問2：いま一番ほしい時間は？',
        choices: [
            { label: 'ひとりでぼーっとする時間', next: 2 },
            { label: 'やさしい言葉をもらう時間', next: 3 },
            { label: '温かい飲み物を飲む時間', next: 3 }
        ]
    },
    {
        id: 2,
        text: '質問3：どんな場所が落ち着く？',
        choices: [
            { label: '日だまりのある部屋', next: 3 },
            { label: '静かな図書館やカフェ', next: 3 },
            { label: '風通しのいい窓辺', next: 3 },
            { label: '布団の中', next: 3 }
        ]
    },
    {
        id: 3,
        text: '質問4：今日いちばん大事にしたいことは？',
        choices: [
            { label: '無理をしないこと', result: 'rest' },
            { label: '自分の気持ちを認めること', result: 'focus' },
            { label: '小さな楽しみを見つけること', result: 'walk' }
        ]
    }
];

// 結果データ
const results = {
    rest: {
        title: '「ひなたぼっこ」タイプ',
        description: '今はがんばるより、ほっと一息つく時間を優先して大丈夫です。'
    },
    focus: {
        title: '「こころの整理」タイプ',
        description: '自分の本音を少しずつ言葉にしていくと、気持ちが軽くなります。'
    },
    walk: {
        title: '「ちいさな冒険」タイプ',
        description: '好きな飲み物を用意したり、少し景色を変えたりして気分をほぐしましょう。'
    }
};

const stepEl = document.getElementById('step');
const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const retryBtn = document.getElementById('retry-btn');

let introTimerId = null;

function clearIntroTimer() {
    if (introTimerId !== null) {
        clearTimeout(introTimerId);
        introTimerId = null;
    }
}

// 最初は一言だけを表示し、一定時間後に最初の質問へ進む
function renderIntro() {
    clearIntroTimer();
    document.body.classList.remove('is-result');
    stepEl.textContent = '';
    questionEl.textContent = intro.question;
    choicesEl.innerHTML = '';
    retryBtn.hidden = true;

    introTimerId = setTimeout(() => {
        renderQuestion(0);
    }, INTRO_DURATION_MS);
}

// 質問を表示する関数
function renderQuestion(questionId) {
    clearIntroTimer();
    const q = questions.find((item) => item.id === questionId);
    if (!q) return;

    document.body.classList.remove('is-result');
    stepEl.textContent = `質問 ${questionId + 1}`;
    retryBtn.hidden = true;
    questionEl.textContent = q.text;
    choicesEl.innerHTML = '';

    q.choices.forEach((choice) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.textContent = choice.label;

        btn.addEventListener('click', () => {
            if (choice.result) {
                renderResult(choice.result);
            } else if (typeof choice.next === 'number') {
                renderQuestion(choice.next);
            }
        });

        choicesEl.appendChild(btn);
    });
}

// 結果を表示する関数
function renderResult(resultKey) {
    clearIntroTimer();
    const res = results[resultKey];
    if (!res) return;

    document.body.classList.add('is-result');
    stepEl.textContent = '診断結果';
    questionEl.textContent = res.title;
    choicesEl.innerHTML = `<p>${res.description}</p>`;
    retryBtn.hidden = false;
}

retryBtn.addEventListener('click', renderIntro);

// 最初は一言からスタート
renderIntro();