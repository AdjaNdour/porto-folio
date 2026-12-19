(function () {
  const themeToggle = document.getElementById('themeToggle');
  const htmlElement = document.documentElement;
  let themeStorageUnavailable = false;

  try {
    const savedTheme = localStorage.getItem('adja_portfolio_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      htmlElement.setAttribute('data-theme', savedTheme);
    }
  } catch (error) {
    themeStorageUnavailable = true;
  }

  if (themeToggle) {
    const updateThemeControl = () => {
      const isLight = htmlElement.getAttribute('data-theme') === 'light';
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute('aria-label', `Passer au mode ${isLight ? 'sombre' : 'clair'}`);
    };

    updateThemeControl();
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlElement.setAttribute('data-theme', newTheme);
      updateThemeControl();

      let themeSaved = true;
      try {
        localStorage.setItem('adja_portfolio_theme', newTheme);
      } catch (error) {
        themeSaved = false;
      }

      if (themeSaved) {
        window.PortfolioToast.show(`Thème ${newTheme === 'dark' ? 'Sombre' : 'Clair'} activé`, 'info');
      } else {
        window.PortfolioToast.show("Le thème est appliqué, mais ne peut pas être mémorisé sur cet appareil.", 'info');
      }
    });
  }

  if (themeStorageUnavailable) {
    window.PortfolioToast.show("Le thème sera réinitialisé à la prochaine visite.", 'info');
  }
})();
