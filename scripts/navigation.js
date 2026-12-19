(function () {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('mobile-open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('mobile-open');
      });
    });
  }

  const navigationTargets = navLinks
    .map(link => document.getElementById((link.getAttribute('href') || '').slice(1)))
    .filter(Boolean);

  function updateActiveNavigation() {
    if (navigationTargets.length === 0) return;

    const scrollPosition = window.scrollY + 180;
    let activeSection = navigationTargets[0];

    navigationTargets.forEach(section => {
      if (section.offsetTop <= scrollPosition) {
        activeSection = section;
      }
    });

    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === `#${activeSection.id}`;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  const backToTopButton = document.getElementById('backToTop');

  function updateScrollControls() {
    if (backToTopButton) {
      backToTopButton.classList.toggle('show', window.pageYOffset > 450);
    }
    updateActiveNavigation();
  }

  window.addEventListener('scroll', updateScrollControls, { passive: true });
  window.addEventListener('hashchange', updateActiveNavigation);
  updateScrollControls();

  if (backToTopButton) {
    backToTopButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
})();
