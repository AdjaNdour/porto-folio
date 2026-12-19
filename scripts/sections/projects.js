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
})();
