(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;

  try {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      preference = savedTheme;
    }
  } catch {
    // Keep theme switching available when storage is blocked.
  }

  let toggle;
  const applyTheme = () => {
    const theme = preference || (systemTheme.matches ? 'dark' : 'light');
    root.dataset.theme = theme;

    if (toggle) {
      const isDark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.firstElementChild.textContent = isDark ? '☀️' : '🌙';
    }
  };

  applyTheme();
  systemTheme.addEventListener('change', applyTheme);

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.getElementById('darkModeToggle');
    applyTheme();
    toggle.hidden = false;

    toggle.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem('theme', preference);
      } catch {
        // The selection still applies on the current page.
      }
    });
  });
})();
