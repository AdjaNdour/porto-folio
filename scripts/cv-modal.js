(function () {
  const backdrop = document.getElementById('cvModalBackdrop');
  const openButton = document.getElementById('openCvModalBtn');
  const footerOpenButton = document.getElementById('footerOpenCvBtn');
  const closeButton = document.getElementById('closeCvModalBtn');

  if (!backdrop) return;

  function openModal() {
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (openButton) {
    openButton.addEventListener('click', openModal);
  }

  if (footerOpenButton) {
    footerOpenButton.addEventListener('click', event => {
      event.preventDefault();
      openModal();
    });
  }

  if (closeButton) {
    closeButton.addEventListener('click', closeModal);
  }

  backdrop.addEventListener('click', event => {
    if (event.target === backdrop) closeModal();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && backdrop.classList.contains('active')) {
      closeModal();
    }
  });
})();
