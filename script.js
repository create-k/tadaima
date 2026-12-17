// JavaScript
// console.log('Hello world!');







const open = document.querySelector('#btn-open');
const close = document.querySelector('#btn-close');
const menu = document.querySelector('#menu');

// メニュー項目を配列に格納
const items = document.querySelectorAll('.item');

const menuOpen = () => {
    const keyframes = {
        visibility: ['hidden', 'visible'],
        opacity: [0, 1]
    }
    const options = {
        duration: 600,
        easing: 'ease',
        fill: 'forwards',
    }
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

}
open.addEventListener('click', menuOpen);

const menuClose = () => {
    const keyframes = {
        visibility: ['visible', 'hidden'],
        opacity: [1, 0]
    }
    const options = {
        duration: 600,
        easing: 'ease',
        fill: 'forwards',
    }
    menu.animate(keyframes, options);

    items.forEach((item) => {
        item.animate({ opacity: [1, 0] }, {
            duration: 600,
            easing: 'ease',
            fill: 'forwards',
        });
    });

}
close.addEventListener('click', menuClose);


const door3 = document.querySelector('.door3');
const door4 = document.querySelector('.door4');

function toggleDoors() {
  if (!door3 || !door4) return;
  door3.classList.toggle('is-close');
  door4.classList.toggle('is-close');
}

if (door3) {
  door3.addEventListener('click', toggleDoors);
}

if (door4) {
  door4.addEventListener('click', toggleDoors);
}


// リンク先
const pageLinks = [
  { selector: '.book', url: 'diary/diary.html' },
  { selector: '.tea', url: 'chores/chores.html#modal2' },
  { selector: '.mikan', url: 'chores/chores.html#modal1' }
];

pageLinks.forEach(({ selector, url }) => {
  const el = document.querySelector(selector);
  if (!el) return;

  el.style.cursor = 'pointer';
  el.addEventListener('click', () => {
    window.location.href = url;
  });
});


window.addEventListener("load", () => {
  const bubble = document.getElementById("welcome-bubble");
  if (!bubble) return;

  const showDelay = 1000; // ページ読み込みから表示するまでの待ち時間（1.6秒）
  const visibleDuration = 4000; // 表示されてから消え始めるまでの時間（4秒）

  setTimeout(() => {
    bubble.classList.add("is-shown");

    // 表示されたあと、指定した時間が経ったら消す
    setTimeout(() => {
      bubble.classList.remove("is-shown");
    }, visibleDuration);
  }, showDelay);
});




// 半纏
const hantenEl = document.querySelector('.hanten');
const grandmaImg = document.getElementById('grandma-img');

const HANTEN_WEAR_DURATION = 3000; // 半纏を着ている時間（ミリ秒：3000 = 3秒）
const GRANDMA_DEFAULT_SRC = 'images/grandma.svg';
const GRANDMA_HANTEN_SRC = 'images/grandma_hanten.svg';

let hantenTimerId = null;

if (hantenEl && grandmaImg) {
  hantenEl.addEventListener('click', () => {
    if (hantenTimerId !== null) {
      clearTimeout(hantenTimerId);
    }

    // 半纏を消して、おばあちゃんを半纏姿に変更
    hantenEl.classList.add('is-wearing');
    grandmaImg.src = GRANDMA_HANTEN_SRC;

    // 一定時間後に元の状態へ戻す
    hantenTimerId = setTimeout(() => {
      grandmaImg.src = GRANDMA_DEFAULT_SRC;
      hantenEl.classList.remove('is-wearing');
      hantenTimerId = null;
    }, HANTEN_WEAR_DURATION);
  });
}