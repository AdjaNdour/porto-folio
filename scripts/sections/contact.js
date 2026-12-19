(function () {
  const contactForm = document.getElementById('contactForm');
  const senderName = document.getElementById('senderName');
  const senderEmail = document.getElementById('senderEmail');
  const senderSubject = document.getElementById('senderSubject');
  const senderMessage = document.getElementById('senderMessage');
  const charCounter = document.getElementById('charCounter');

  const copyEmailButton = document.getElementById('copyEmailBtn');
  if (copyEmailButton) {
    copyEmailButton.addEventListener('click', () => {
      navigator.clipboard.writeText('adjacourandour4@gmail.com')
        .then(() => window.PortfolioToast.show('Email copié dans le presse-papier !', 'success'))
        .catch(() => window.PortfolioToast.show('Impossible de copier automatiquement', 'info'));
    });
  }

  if (senderMessage && charCounter) {
    senderMessage.addEventListener('input', () => {
      const length = senderMessage.value.length;
      charCounter.textContent = `${length} / 800`;
      charCounter.style.color = length > 800 ? '#ef4444' : '';
    });
  }

  if (contactForm && senderName && senderEmail && senderSubject && senderMessage) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const whatsappMessage = [
        `Bonjour Adja, je m'appelle ${senderName.value.trim()}.`,
        `Mon email : ${senderEmail.value.trim()}`,
        `Objet : ${senderSubject.value.trim()}`,
        '',
        senderMessage.value.trim()
      ].join('\n');

      window.location.href = `https://wa.me/221774799479?text=${encodeURIComponent(whatsappMessage)}`;
    });
  }
})();
