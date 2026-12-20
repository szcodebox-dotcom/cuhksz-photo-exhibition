/* Homepage light studies and year comparison. */
(() => {
  'use strict';
  const selected = [
    '7281c682a8d488c3debb',
    '1d2e4b9b195e67b5ae88',
    '9a58ef492613db718d74',
    'bd067688d98b9ea44edb',
    'ed179413f9e82153e895',
    'cb70a7614f961ba3c9bf',
    'ce9fb7b57d4cfb58a510',
    '0aab7618a6af856b4bc7',
    'bb4c5248e370e8cbcc30',
    '74a73d5be83f4708fb5e',
    '7d41049b16f8fad421b7',
    'bf28e5d37a9a87e57bff',
    '403700e52bfa030a0bec',
    '2fa2f726647ea2221d3a',
    '9d4af27e21b1d080ef05',
    'dbc34d6b8569bc064a25',
    '67442937f2ce4598e33e',
    '4fc5b0856de85acfa41c',
    'bd4309aba21ab35c4b1b',
    '7f43611f300136f5e7d7',
    '02c2e520c44bf73149f0',
    '3ac25e3257d23c70794a',
    '4c3f05a5031de40dce4f',
    '1dd9bbeb13a271aaaaca',
    'dbcd5d19e112bc11eabe',
    'be4a9a1f2c3c2e4583a6',
    'dc78a7cdd9af7b8abea5',
    '1fef0cdd3d64d2c13785',
    'f90781f067fd828e95f7',
    '3002cfbd76f011a7580e'
  ];
  const zh = () => !document.documentElement.lang.toLowerCase().startsWith('en');
  const pad = i => String(i).padStart(2, '0');
  const source = id => 'archive/full/' + id + '.webp?v=hundred1';

  window.initImmersionSections = function (manifest, opts = {}) {
    const mount = typeof opts.mount === 'string' ? document.querySelector(opts.mount) : opts.mount;
    if (!mount || !Array.isArray(manifest) || mount.dataset.immersionReady) return false;
    const map = new Map(manifest.map(p => [p.id, p]));
    const works = selected.map(id => map.get(id)).filter(Boolean);
    if (!works.length) return false;
    const ids = works.map(p => p.id);
    const count = ids.length;
    mount.dataset.immersionReady = 'true';
    mount.innerHTML = `
      <section class="imm-darkroom" id="darkroom" aria-labelledby="imm-heading">
        <div class="imm-top">
          <div>
            <p class="imm-kicker" data-zh="暗房展墙 · ${count} 幅" data-en="THE DARKROOM · ${count} PHOTOGRAPHS"></p>
            <h2 id="imm-heading" data-zh="光落在夜与水之间" data-en="Between Night and Water"></h2>
            <p class="imm-lead" data-zh="天色暗下去，一扇扇窗又把光还给了水面。" data-en="As daylight fades, the windows give the light back to the water."></p>
          </div>
          <div class="imm-controls">
            <span class="imm-counter" aria-live="off"></span>
            <button type="button" class="imm-prev" aria-controls="imm-track">←</button>
            <button type="button" class="imm-play" aria-controls="imm-track"></button>
            <button type="button" class="imm-next" aria-controls="imm-track">→</button>
          </div>
        </div>
        <div class="imm-track" id="imm-track" tabindex="0" role="region"></div>
        <div class="imm-rule">
          <span data-zh="点按作品查看大图" data-en="OPEN A PHOTOGRAPH TO ENLARGE"></span>
          <span data-zh="向左滑动继续观看 →" data-en="SWIPE TO EXPLORE →"></span>
        </div>
        <span class="imm-sr imm-live" aria-live="polite"></span>
      </section>
      <section class="imm-time" id="time-comparison" aria-labelledby="imm-time-heading">
        <div class="imm-time-head">
          <p class="imm-kicker" data-zh="两度驻足 · 2017 / 2019" data-en="TWO VISITS · 2017 / 2019"></p>
          <h2 id="imm-time-heading" data-zh="拖动时间，看见校园长大" data-en="A Campus Takes Shape"></h2>
          <p data-zh="拖动分界线，从广场的灯火走到池畔的晚霞。" data-en="Drag the line from the lights of the square to the last light on the pond."></p>
        </div>
        <div class="imm-compare" style="--imm-split:50%">
          <img loading="lazy" decoding="async" src="${source('dbcd5d19e112bc11eabe')}" alt="">
          <div class="imm-after"><img loading="lazy" decoding="async" src="${source('7281c682a8d488c3debb')}" alt=""></div>
          <span class="imm-badge imm-left">2017</span>
          <span class="imm-badge imm-right">2019</span>
          <span class="imm-line" aria-hidden="true"><span>↔</span></span>
          <input class="imm-slider" type="range" min="0" max="100" value="50" aria-describedby="imm-time-note">
        </div>
        <p id="imm-time-note" class="imm-time-note" data-zh="两幅照片取景角度不同，分别摄于 2017 年与 2019 年。" data-en="Photographed in 2017 and 2019 from different viewpoints."></p>
      </section>`;

    const find = selector => mount.querySelector(selector);
    const root = find('.imm-darkroom');
    const track = find('.imm-track');
    const play = find('.imm-play');
    const counter = find('.imm-counter');
    const live = find('.imm-live');
    const slider = find('.imm-slider');
    const compare = find('.imm-compare');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const cards = works.map((p, i) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'imm-card';
      card.dataset.id = p.id;
      card.setAttribute('aria-haspopup', 'dialog');
      card.style.setProperty('--aspect', p.width / p.height || 1.5);
      const image = document.createElement('img');
      image.loading = 'lazy';
      image.decoding = 'async';
      image.draggable = false;
      image.alt = '';
      image.src = source(p.id);
      // The web print may have been cropped. Keep the whole composition in view.
      image.addEventListener('load', () => {
        card.style.setProperty('--aspect', image.naturalWidth / image.naturalHeight);
      });
      const meta = document.createElement('span');
      meta.className = 'imm-meta';
      const label = document.createElement('span');
      label.className = 'imm-card-title';
      label.dataset.id = p.id;
      const number = document.createElement('span');
      number.textContent = pad(i + 1) + ' / ' + (p.year || '—');
      meta.append(label, number);
      card.append(image, meta);
      card.addEventListener('click', () => {
        document.dispatchEvent(new CustomEvent('exhibition:open-work', {
          detail: { id: p.id, ids: ids.slice() }
        }));
      });
      track.append(card);
      return card;
    });

    let index = 0;
    let paused = reduce.matches;
    let visible = false;
    let timer, settleTimer, pointer, dragging = false;
    function sync() {
      counter.textContent = pad(index + 1) + ' / ' + pad(count);
      cards.forEach((card, i) => {
        card.tabIndex = i === index ? 0 : -1;
        card.setAttribute('aria-current', String(i === index));
      });
      play.textContent = paused ? '▶' : 'Ⅱ';
      play.setAttribute('aria-pressed', String(paused));
      play.setAttribute('aria-label', paused
        ? (zh() ? '开始自动播放' : 'Play slideshow')
        : (zh() ? '暂停自动播放' : 'Pause slideshow'));
    }

    // Neither a stationary cursor nor focus on the play button should block playback.
    function canPlay() {
      return !paused && visible && !pointer && !document.hidden && !document.querySelector('dialog[open]');
    }
    function schedule() {
      clearTimeout(timer);
      if (canPlay()) timer = setTimeout(() => { if (canPlay()) go(index + 1); }, 6000);
    }
    function left(i) {
      return cards[i].offsetLeft - cards[0].offsetLeft;
    }
    function nearest() {
      let closest = 0;
      for (let i = 1; i < count; i++) {
        if (Math.abs(left(i) - track.scrollLeft) < Math.abs(left(closest) - track.scrollLeft)) closest = i;
      }
      return closest;
    }
    function go(i, manual = false) {
      clearTimeout(settleTimer);
      const target = (i + count) % count;
      const animate = !reduce.matches && Math.abs(index - target) <= 1;
      index = target;
      track.scrollTo({ left: left(index), behavior: animate ? 'smooth' : 'instant' });
      sync();
      if (manual) live.textContent = counter.textContent;
      schedule();
    }
    // Wait for the browser's native touch / trackpad snap before reading the active frame.
    track.addEventListener('scroll', () => {
      clearTimeout(timer);
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (dragging) return;
        index = nearest();
        sync();
        schedule();
      }, 140);
    }, { passive: true });

    find('.imm-prev').addEventListener('click', () => go(index - 1, true));
    find('.imm-next').addEventListener('click', () => go(index + 1, true));
    play.addEventListener('click', () => {
      paused = !paused;
      sync();
      schedule();
    });
    root.addEventListener('keydown', e => {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      const targets = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: count - 1 };
      if (Object.hasOwn(targets, e.key)) {
        e.preventDefault();
        go(targets[e.key], true);
        if (e.target.closest('.imm-card')) cards[index].focus({ preventScroll: true });
      } else if (e.target === track && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        cards[index].click();
      }
    });

    // Touch gets native inertial scrolling. Mouse drags use the same snap points.
    track.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      pointer = { id: e.pointerId, x: e.clientX, start: track.scrollLeft };
      schedule();
    });
    track.addEventListener('pointermove', e => {
      if (e.pointerId !== pointer?.id || e.pointerType !== 'mouse') return;
      const dx = e.clientX - pointer.x;
      if (!dragging && Math.abs(dx) < 7) return;
      if (!dragging) {
        dragging = true;
        track.setPointerCapture(e.pointerId);
        track.classList.add('imm-dragging');
      }
      track.scrollLeft = pointer.start - dx;
    });
    function release(e) {
      if (e.pointerId !== pointer?.id) return;
      pointer = null;
      if (dragging) {
        dragging = false;
        const next = nearest();
        track.classList.remove('imm-dragging');
        go(next, true);
      } else {
        schedule();
      }
    }
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    track.addEventListener('lostpointercapture', release);
    document.addEventListener('visibilitychange', schedule);
    document.querySelectorAll('dialog').forEach(dialog => {
      new MutationObserver(schedule).observe(dialog, { attributes: true, attributeFilter: ['open'] });
    });
    reduce.addEventListener?.('change', () => {
      if (reduce.matches) paused = true;
      sync();
      schedule();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
        schedule();
      }, { threshold: [0, 0.15] }).observe(track);
    } else {
      const check = () => {
        const rect = track.getBoundingClientRect();
        visible = rect.top < innerHeight && rect.bottom > 0;
        schedule();
      };
      window.addEventListener('scroll', check, { passive: true });
      check();
    }

    // Account for the actual width of the last print so it can snap flush left.
    function align() {
      track.style.setProperty('--last-size', cards[count - 1].getBoundingClientRect().width + 'px');
      if (!pointer && !dragging) track.scrollTo({ left: left(index), behavior: 'instant' });
    }
    if ('ResizeObserver' in window) {
      const resize = new ResizeObserver(align);
      resize.observe(track);
      resize.observe(cards[count - 1]);
    } else {
      window.addEventListener('resize', align);
    }

    function split() {
      compare.style.setProperty('--imm-split', slider.value + '%');
      const labelSpace = 100 * 82 / compare.clientWidth;
      find('.imm-left').hidden = slider.valueAsNumber < labelSpace;
      find('.imm-right').hidden = slider.valueAsNumber > 100 - labelSpace;
      slider.setAttribute('aria-valuetext', '2017 · ' + slider.value + '% / 2019 · ' + (100 - slider.value) + '%');
    }
    slider.addEventListener('input', split);
    if ('ResizeObserver' in window) new ResizeObserver(split).observe(compare);
    function translate() {
      mount.querySelectorAll('[data-zh]').forEach(e => { e.textContent = e.dataset[zh() ? 'zh' : 'en']; });
      cards.forEach((card, i) => {
        const p = works[i];
        const name = typeof opts.titleFor === 'function' ? opts.titleFor(p) : p.name;
        card.querySelector('.imm-card-title').textContent = name;
        card.setAttribute('aria-label', pad(i + 1) + ' / ' + count + ' · ' + (p.year || '') + ' · ' + name);
      });
      find('.imm-prev').setAttribute('aria-label', zh() ? '上一幅' : 'Previous photograph');
      find('.imm-next').setAttribute('aria-label', zh() ? '下一幅' : 'Next photograph');
      track.setAttribute('aria-label', zh() ? '暗房摄影作品，可横向滑动' : 'Darkroom photographs, swipe to explore');
      slider.setAttribute('aria-label', zh() ? '拖动查看 2017 和 2019 年的校园照片' : 'Slide between the 2017 and 2019 campus photographs');
      find('.imm-compare > img').alt = zh() ? '2017 年，暮色中广场两侧的灯光' : 'Lights across the square at dusk, 2017';
      find('.imm-after img').alt = zh() ? '2019 年，水中映着楼宇和晚霞' : 'Campus buildings and sunset reflected in the pond, 2019';
      sync();
    }
    new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    translate();
    split();
    align();
    // Both anchors appear after the asynchronous manifest arrives.
    if (['#darkroom', '#time-comparison'].includes(location.hash)) {
      const hash = location.hash;
      requestAnimationFrame(() => {
        if (location.hash === hash) find(hash).scrollIntoView({ behavior: 'instant', block: 'start' });
      });
    }
    return { count, ids: ids.slice() };
  };
})();
