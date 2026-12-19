(function () {
  const counters = document.querySelectorAll('#home .counter');
  const metricsBar = document.querySelector('#home .hero-metrics-bar');
  let countersStarted = false;

  function runCounters() {
    counters.forEach(counter => {
      const target = Number(counter.getAttribute('data-target'));
      const duration = 2000;
      const stepTime = 25;
      const increment = target / (duration / stepTime);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = String(target);
          clearInterval(timer);
        } else {
          counter.textContent = String(Math.floor(current));
        }
      }, stepTime);
    });
  }

  if (metricsBar && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          runCounters();
          observer.disconnect();
        }
      });
    }, { threshold: 0.4 });

    observer.observe(metricsBar);
  }

  const spotlight = document.getElementById('mouseSpotlight');
  if (spotlight && window.innerWidth > 992) {
    document.addEventListener('mousemove', event => {
      spotlight.style.left = `${event.clientX}px`;
      spotlight.style.top = `${event.clientY}px`;
      spotlight.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      spotlight.style.opacity = '0';
    });
  }

})();
