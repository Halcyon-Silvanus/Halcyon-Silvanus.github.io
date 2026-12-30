(() => {
  const root = document.documentElement;
  const language = document.querySelector('#language');
  const theme = document.querySelector('#theme');
  const toggle = document.querySelector('#toggle');
  const menu = document.querySelector('#menu');
  const links = [...menu.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const header = document.querySelector('.header');
  const gallery = document.querySelector('.art');
  const photos = gallery.querySelector('.photos');
  const bar = gallery.querySelector('.photo-bar');
  const caption = bar.querySelector('.caption');
  const playback = bar.querySelector('#playback');
  const previous = bar.querySelector('#previous');
  const next = bar.querySelector('#next');
  const dots = bar.querySelectorAll('.slide');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const slides = [...photos.querySelectorAll('img')].map((img, i) => ({
    img, dot: dots[i], zh: img.alt,
    original: i === 0 ? photos.href : img.src
  }));
  let current = slides[0];
  let paused = motion.matches;
  let timer;

  function showLandscape() {
    photos.hidden = true;
    gallery.removeAttribute('aria-label');
    document.querySelector('#terrain').hidden = false;
    const script = document.createElement('script');
    script.src = './assets/landscape.js';
    document.head.append(script);
  }

  function schedule() {
    clearTimeout(timer);
    if (!paused && !document.hidden && !bar.hidden) {
      timer = setTimeout(() => step(1), 6000);
    }
  }

  function showPhoto(slide) {
    current = slide;
    for (const { img, dot } of slides) {
      if (img === current.img) {
        img.removeAttribute('aria-hidden');
        dot.setAttribute('aria-current', 'true');
      } else {
        img.setAttribute('aria-hidden', 'true');
        dot.removeAttribute('aria-current');
      }
    }
    photos.href = current.original;
    caption.textContent = current.dot.title;
    schedule();
  }

  function step(direction) {
    const available = slides.filter(s => !s.dot.hidden);
    if (available.length < 2) return;
    const index = (available.indexOf(current) + direction + available.length) % available.length;
    showPhoto(available[index]);
  }

  function checkImages() {
    // Keep the initial view stable while the other photos download.
    for (const { img, dot } of slides) dot.hidden = !img.naturalWidth;
    const ready = slides.filter(s => !s.dot.hidden);
    bar.hidden = ready.length < 2 || !current.img.complete;
    if (current.img.complete && !current.img.naturalWidth) {
      if (ready.length) showPhoto(ready[0]);
      else if (slides.every(s => s.img.complete) && !photos.hidden) showLandscape();
    }
    schedule();
  }

  function photoLabels(en) {
    if (photos.hidden) return;
    gallery.setAttribute('aria-label', en ? 'Nanhu Campus photos' : '中国矿业大学南湖校区风光');
    photos.title = en ? 'View full resolution' : '查看原图';
    previous.setAttribute('aria-label', en ? 'Previous photo' : '上一张');
    next.setAttribute('aria-label', en ? 'Next photo' : '下一张');
    for (const { img, dot, zh } of slides) {
      img.alt = en ? img.dataset.en : zh;
      dot.title = en ? dot.dataset.en : dot.dataset.zh;
      dot.setAttribute('aria-label', dot.title);
    }
    caption.textContent = current.dot.title;
    caption.setAttribute('aria-live', paused ? 'polite' : 'off');
    playback.classList.toggle('paused', paused);
    playback.title = en ? (paused ? 'Play slideshow' : 'Pause slideshow') : (paused ? '开始轮播' : '暂停轮播');
    playback.setAttribute('aria-label', playback.title);
  }

  function setPaused(value) {
    paused = value;
    photoLabels(root.lang === 'en');
    schedule();
  }

  for (const slide of slides) {
    slide.img.addEventListener('load', checkImages);
    slide.img.addEventListener('error', checkImages);
    slide.dot.addEventListener('click', () => showPhoto(slide));
  }
  checkImages();
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  playback.addEventListener('click', () => setPaused(!paused));
  motion.addEventListener('change', () => setPaused(motion.matches));
  document.addEventListener('visibilitychange', schedule);
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  let touch;
  photos.addEventListener('touchstart', event => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  photos.addEventListener('touchend', event => {
    if (!touch) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touch.clientX;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(end.clientY - touch.clientY)) {
      if (event.cancelable) event.preventDefault();
      step(dx < 0 ? 1 : -1);
    }
    touch = null;
  });

  function labels() {
    const en = root.lang === 'en';
    const dark = root.dataset.theme === 'dark';
    document.title = en ? 'Wen Jay · Academic Homepage' : 'Wen Jay · 个人学术主页';
    photoLabels(en);
    language.setAttribute('aria-label', en ? '切换为中文' : 'Switch to English');
    theme.setAttribute('aria-label', en
      ? (dark ? 'Switch to light mode' : 'Switch to dark mode')
      : (dark ? '切换至浅色模式' : '切换至深色模式'));
    toggle.setAttribute('aria-label', en ? 'Navigation' : '导航菜单');
    menu.setAttribute('aria-label', en ? 'Main' : '主导航');
  }

  language.addEventListener('click', () => {
    root.lang = root.lang === 'en' ? 'zh-CN' : 'en';
    try { localStorage.setItem('lang', root.lang); } catch {}
    labels();
    highlight();
  });
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    labels();
  });

  function showMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', () => showMenu(!menu.classList.contains('open')));
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target)) showMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      showMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!header.contains(e.target)) showMenu(false);
  });

  function highlight() {
    const top = header.offsetHeight + 40;
    let active = sections.findLastIndex(section => section.getBoundingClientRect().top <= top);
    // Several of the short sections can share the same final scroll position.
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
      const target = links.findIndex(link => link.hash === location.hash);
      active = target >= 0 && sections[target].getBoundingClientRect().top >= top - 42
        ? target : window.scrollY > 0 ? sections.length - 1 : 0;
    }
    links.forEach((link, i) => {
      if (i === Math.max(active, 0)) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', highlight, { passive: true });
  window.addEventListener('resize', highlight);
  window.addEventListener('hashchange', highlight);
  document.querySelector('#year').textContent = new Date().getFullYear();
  labels();
  highlight();
})();
