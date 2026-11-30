// AI-assisted code written for this portfolio, without a website template.
(() => {
  const root = document.documentElement;
  const languageButton = document.getElementById('language-toggle');
  const themeButton = document.getElementById('theme-toggle');
  const textItems = [...document.querySelectorAll('[data-cn]')].map(node => ({
    node, english: node.textContent, chinese: node.dataset.cn
  }));
  const labelledItems = [...document.querySelectorAll('[data-cn-label]')].map(node => ({
    node, english: node.getAttribute('aria-label'), chinese: node.dataset.cnLabel
  }));
  const readPreference = key => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const savePreference = (key, value) => {
    try { localStorage.setItem(key, value); } catch { /* Preferences are optional. */ }
  };
  let language = readPreference('sb-language') === 'zh-CN' ? 'zh-CN' : 'en';
  let theme = readPreference('sb-theme') === 'dark' ? 'dark' : 'light';

  function updateThemeButton() {
    const dark = theme === 'dark';
    themeButton.textContent = language === 'en'
      ? (dark ? 'Light mode' : 'Dark mode')
      : (dark ? '浅色模式' : '深色模式');
    themeButton.setAttribute('aria-pressed', String(dark));
  }

  function applyLanguage() {
    const chinese = language === 'zh-CN';
    root.lang = language;
    textItems.forEach(item => {
      item.node.textContent = chinese ? item.chinese : item.english;
    });
    labelledItems.forEach(item => {
      item.node.setAttribute('aria-label', chinese ? item.chinese : item.english);
    });
    languageButton.textContent = chinese ? 'EN' : '中文';
    languageButton.lang = chinese ? 'en' : 'zh-CN';
    languageButton.setAttribute('aria-label', chinese ? 'Switch to English' : '切换到中文');
    document.title = chinese ? '包朔齐 | 个人网站' : 'Shuoqi Bao | Personal Website';
    updateThemeButton();
  }

  languageButton.addEventListener('click', () => {
    language = language === 'en' ? 'zh-CN' : 'en';
    savePreference('sb-language', language);
    applyLanguage();
  });
  themeButton.addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = theme;
    savePreference('sb-theme', theme);
    updateThemeButton();
  });

  root.dataset.theme = theme;
  applyLanguage();
  languageButton.hidden = false;
  themeButton.hidden = false;

  // Highlight a section link as its heading enters the reading area.
  if ('IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('nav a[href^="#"]')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          if (link.hash === `#${entry.target.id}`) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-15% 0px -55% 0px' });
    links.forEach(link => {
      const section = document.querySelector(link.hash);
      if (section) observer.observe(section);
    });
    observer.observe(document.getElementById('top'));
  }
})();
