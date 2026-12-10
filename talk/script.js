// 質問データ（id: 0〜3 の全4問）
const questions = [
  {
    id: 0,
    text: '質問1：今の気分に近いのはどれ？',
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
      { label: '布団の中', next: 3 } // 4つ目の選択肢もそのまま追加可能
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

// 質問を表示する関数
function renderQuestion(questionId) {
  const q = questions.find((item) => item.id === questionId);
  if (!q) return;

  document.body.classList.remove('is-result');
  retryBtn.hidden = true;
  stepEl.textContent = `Q${q.id + 1} / ${questions.length}`;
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
  const res = results[resultKey];
  if (!res) return;

  document.body.classList.add('is-result');
  stepEl.textContent = '診断結果';
  questionEl.textContent = res.title;
  choicesEl.innerHTML = `<p>${res.description}</p>`;
  retryBtn.hidden = false;
}

retryBtn.addEventListener('click', () => renderQuestion(0));

// 最初の質問を表示
renderQuestion(0);