/* Language button */
(function () {
  var root = document.documentElement;
  var images = document.querySelectorAll('img[data-alt-zh]');
  images.forEach(function (img) { img.dataset.altEn = img.alt; });

  function show(lang) {
    var zh = lang === 'zh-Hans';
    root.lang = lang;
    document.title = zh ? 'Kwok Yew Weng，软件开发者' : 'Kwok Yew Weng, software developer';
    images.forEach(function (img) { img.alt = zh ? img.dataset.altZh : img.dataset.altEn; });
  }
  show(root.lang);

  document.getElementById('lang').addEventListener('click', function () {
    var next = root.lang === 'en' ? 'zh-Hans' : 'en';
    show(next);
    try { localStorage.setItem('lang', next); } catch (e) {}
    // Drop ?lang= so a reload keeps the choice just made.
    if (location.search) history.replaceState(null, '', location.pathname + location.hash);
  });
})();

/* Slide things in as they scroll into view */
(function () {
  var items = document.querySelectorAll('[data-in]');
  function reveal(el) {
    if (el.classList.contains('in')) return;
    el.classList.add('in');
    // Once the staggered entrance is over, hover should respond at once.
    setTimeout(function () { el.classList.add('done'); }, 1500);
  }
  if (!('IntersectionObserver' in window)) { items.forEach(reveal); return; }
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { reveal(e.target); seen.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  items.forEach(function (el) { seen.observe(el); });
})();

/* Hero logos take turns, one tile at a time */
(function () {
  var tiles = document.querySelectorAll('[data-logos]');
  if (!tiles.length || !tiles[0].animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var turn = 0;
  setInterval(function () {
    if (document.hidden) return;
    var tile = tiles[turn++ % tiles.length];
    var names = tile.dataset.logos.split(' ');
    var next = names[(names.indexOf(tile.src.match(/([^/]+)\.svg/)[1]) + 1) % names.length];
    var ease = { duration: 260, easing: 'ease-in-out' };
    tile.animate([{ scale: 1 }, { scale: 0 }], ease).onfinish = function () {
      tile.src = 'assets/logos/' + next + '.svg';
      tile.animate([{ scale: 0 }, { scale: 1.12 }, { scale: 1 }], { duration: 420, easing: 'ease-out' });
    };
  }, 1500);
})();

/* Mini auction in the hero: the visitor against a script */
(function () {
  var LENGTH = 15, START = 19000;
  var $ = function (id) { return document.getElementById(id); };
  var price, leader, endsAt, clock, rival;

  function both(en, zh) { return '<span lang="en">' + en + '</span><span lang="zh-Hans">' + zh + '</span>'; }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function say(en, zh) { $('status').innerHTML = both(en, zh); }
  function button(en, zh, off) { $('bid').innerHTML = both(en, zh); $('bid').disabled = !!off; }
  function drawTime(left) {
    $('secs').textContent = Math.ceil(left);
    $('track').style.transform = 'scaleX(' + left / LENGTH + ')';
  }

  function reset() {
    price = START; leader = null; endsAt = null;
    $('price').textContent = money(price);
    $('bids').innerHTML = [['Aina', 0], ['Jason', 100], ['Mei', 250]].map(function (b) {
      return '<li><span>' + b[0] + '</span><span>' + money(START - b[1]) + '</span></li>';
    }).join('');
    drawTime(LENGTH);
    say('Outbid Aina to start the clock', '出价超过 Aina，开始倒计时');
    button('Bid $100 more', '加价 $100');
  }

  function place(who, step) {
    price += step; leader = who;
    $('price').textContent = money(price);
    $('price').classList.remove('bump'); void $('price').offsetWidth; $('price').classList.add('bump');
    var row = document.createElement('li');
    row.innerHTML = '<span>' + (who === 'you' ? both('You', '你') : 'Aina') + '</span><span>' + money(price) + '</span>';
    $('bids').prepend(row);
    while ($('bids').children.length > 3) $('bids').lastChild.remove();
  }

  function finish() {
    clearInterval(clock); clearTimeout(rival);
    drawTime(0);
    if (leader === 'you') say('Sold! The watch is yours.', '成交！手表是你的了。');
    else say('Aina got it this time.', '这次被 Aina 拿走了。');
    endsAt = 0;
    button('Play again', '再玩一次');
  }

  function tick() {
    var left = (endsAt - Date.now()) / 1000;
    if (left <= 0) finish(); else drawTime(left);
  }

  $('bid').addEventListener('click', function () {
    if (endsAt === 0) { reset(); return; }
    if (leader === 'you') return;
    if (!endsAt) { endsAt = Date.now() + LENGTH * 1000; clock = setInterval(tick, 100); }
    place('you', 100);
    say('You’re in the lead', '目前你领先');
    button('Waiting for Aina…', '等 Aina 出价…', true);
    rival = setTimeout(function () {
      place('aina', 50 + 50 * Math.floor(Math.random() * 3));
      say('Aina outbid you', 'Aina 出价比你高');
      button('Bid $100 more', '加价 $100');
    }, 900 + Math.random() * 2200);
  });

  reset();
})();
