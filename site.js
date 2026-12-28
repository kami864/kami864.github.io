(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rand = function (min, max) {
    return min + Math.random() * (max - min);
  };

  // 星屑：给首屏夜空一点细碎的呼吸感。
  var starBox = document.getElementById('heroStars');
  if (starBox) {
    var starFragment = document.createDocumentFragment();
    for (var i = 0; i < 82; i += 1) {
      var star = document.createElement('span');
      star.className = 'star';
      star.style.setProperty('--x', rand(2, 98).toFixed(1) + '%');
      star.style.setProperty('--y', rand(1, 82).toFixed(1) + '%');
      star.style.setProperty('--s', rand(1.1, 2.7).toFixed(1) + 'px');
      star.style.setProperty('--o', rand(0.25, 0.9).toFixed(2));
      star.style.setProperty('--d', rand(2.4, 5.6).toFixed(1) + 's');
      star.style.setProperty('--delay', '-' + rand(0, 5).toFixed(1) + 's');
      starFragment.appendChild(star);
    }
    starBox.appendChild(starFragment);
  }

  // 花瓣：只在用户不介意动效时生成，避免影响阅读。
  var petalBox = document.getElementById('heroPetals');
  if (petalBox && !reduceMotion) {
    var petalFragment = document.createDocumentFragment();
    for (var j = 0; j < 19; j += 1) {
      var petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.setProperty('--x', rand(2, 98).toFixed(1) + '%');
      petal.style.setProperty('--dx', rand(-90, 90).toFixed(0) + 'px');
      petal.style.setProperty('--s', rand(8, 15).toFixed(1) + 'px');
      petal.style.setProperty('--r', rand(-80, 80).toFixed(0) + 'deg');
      petal.style.setProperty('--o', rand(0.32, 0.75).toFixed(2));
      petal.style.setProperty('--b', rand(0, 0.8).toFixed(1) + 'px');
      petal.style.setProperty('--d', rand(12, 23).toFixed(1) + 's');
      petal.style.setProperty('--delay', '-' + rand(0, 20).toFixed(1) + 's');
      petalFragment.appendChild(petal);
    }
    petalBox.appendChild(petalFragment);
  }

  // 顶部导航：离开首屏后切换为浅色磨砂底。
  var topbar = document.getElementById('topbar');
  var syncTopbar = function () {
    if (!topbar) return;
    topbar.classList.toggle('is-scrolled', window.scrollY > 44);
  };
  syncTopbar();
  window.addEventListener('scroll', syncTopbar, { passive: true });

  // 滚动入场。
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.06 },
    );
    revealItems.forEach(function (item) {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.92) {
        item.classList.add('is-visible');
      } else {
        observer.observe(item);
      }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
