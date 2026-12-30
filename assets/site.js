(() => {
  const root = document.documentElement;
  const language = document.querySelector('#language');
  const theme = document.querySelector('#theme');
  const toggle = document.querySelector('#toggle');
  const menu = document.querySelector('#menu');
  const links = [...menu.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const header = document.querySelector('.header');
  const campus = document.querySelector('#campus');

  function showLandscape() {
    campus.hidden = true;
    document.querySelector('#terrain').hidden = false;
    const script = document.createElement('script');
    script.src = './assets/landscape.js';
    document.head.append(script);
  }
  if (campus.complete && !campus.naturalWidth) showLandscape();
  else campus.addEventListener('error', showLandscape, { once: true });

  function labels() {
    const en = root.lang === 'en';
    const dark = root.dataset.theme === 'dark';
    document.title = en ? 'Wen Jay 文嘉 · Academic Homepage' : '文嘉 Wen Jay · 个人学术主页';
    campus.alt = en ? 'Campus and entrance sign at China University of Mining and Technology' : '中国矿业大学校名石与校园建筑';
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
