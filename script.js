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
  { selector: '.tea', url: '' },
  { selector: '.mikan', url: 'chores/game/game1.html' }
];

pageLinks.forEach(({ selector, url }) => {
  const el = document.querySelector(selector);
  if (!el) return;

  el.style.cursor = 'pointer';
  el.addEventListener('click', () => {
    window.location.href = url;
  });
});