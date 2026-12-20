(function () {
  const filters = document.querySelectorAll('#projectFilters .filter-btn');
  const projectCards = document.querySelectorAll('#projects .project-card');

  filters.forEach(button => {
    button.addEventListener('click', () => {
      filters.forEach(filter => filter.classList.remove('active'));
      button.classList.add('active');

      const selectedCategory = button.getAttribute('data-filter');
      projectCards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        const matches = selectedCategory === 'all' || categories.includes(selectedCategory);
        card.classList.toggle('hidden', !matches);
      });
    });
  });

  const projectModal = document.getElementById('projectDetailsModal');
  const projectDialog = document.getElementById('projectDetailsDialog');
  const projectModalContent = document.getElementById('projectDetailsContent');
  const closeProjectModalButton = document.getElementById('closeProjectDetailsBtn');
  let activeTrigger = null;

  function createTextElement(tagName, className, text) {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
  }

  function openProjectDetails(card, trigger) {
    if (!projectModal || !projectDialog || !projectModalContent) return;

    const title = card.querySelector('.project-title')?.textContent.trim();
    const category = card.querySelector('.project-category')?.textContent.trim();
    const summary = card.querySelector('.project-summary')?.textContent.trim();
    if (!title || !summary) return;

    activeTrigger = trigger;
    projectModalContent.replaceChildren();

    const header = document.createElement('header');
    header.className = 'modal-project-header';
    if (category) {
      header.appendChild(createTextElement('span', 'modal-project-badge', category));
    }

    const titleElement = createTextElement('h2', 'modal-project-title', title);
    titleElement.id = 'projectDetailsTitle';
    header.appendChild(titleElement);
    header.appendChild(createTextElement('p', 'project-details-summary', summary));
    projectModalContent.appendChild(header);

    const technologies = card.querySelector('.project-tech-tags');
    if (technologies) {
      projectModalContent.appendChild(
        createTextElement('h3', 'modal-section-title', 'Technologies et domaines')
      );
      const technologyTags = technologies.cloneNode(true);
      technologyTags.classList.add('project-details-tech');
      projectModalContent.appendChild(technologyTags);
    }

    const detailsTemplate = card.querySelector('.project-details-template');
    if (detailsTemplate) {
      projectModalContent.appendChild(detailsTemplate.content.cloneNode(true));
    }

    const projectLinks = card.querySelectorAll('.project-footer-actions a');
    if (projectLinks.length > 0) {
      const actions = document.createElement('div');
      actions.className = 'modal-actions-row';
      projectLinks.forEach(link => actions.appendChild(link.cloneNode(true)));
      projectModalContent.appendChild(actions);
    }

    projectModal.setAttribute('aria-hidden', 'false');
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    closeProjectModalButton?.focus();
  }

  function closeProjectDetails() {
    if (!projectModal) return;

    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (activeTrigger?.isConnected) activeTrigger.focus();
    activeTrigger = null;
  }

  projectCards.forEach(card => {
    const trigger = card.querySelector('.project-details-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => openProjectDetails(card, trigger));
    }
  });

  if (closeProjectModalButton) {
    closeProjectModalButton.addEventListener('click', closeProjectDetails);
  }

  if (projectModal) {
    projectModal.addEventListener('click', event => {
      if (event.target === projectModal) closeProjectDetails();
    });
  }

  document.addEventListener('keydown', event => {
    if (!projectModal?.classList.contains('active')) return;

    if (event.key === 'Escape') {
      closeProjectDetails();
      return;
    }

    if (event.key !== 'Tab' || !projectDialog) return;

    const focusableElements = Array.from(projectDialog.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ));
    if (focusableElements.length === 0) {
      event.preventDefault();
      projectDialog.focus();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  });
})();
