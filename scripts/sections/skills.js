(function () {
  const filters = document.querySelectorAll('#skillsFilters .filter-btn');
  const skillCards = document.querySelectorAll('#skills .skill-card');

  filters.forEach(button => {
    button.addEventListener('click', () => {
      filters.forEach(filter => filter.classList.remove('active'));
      button.classList.add('active');

      const selectedCategory = button.getAttribute('data-filter');
      skillCards.forEach(card => {
        const matches = selectedCategory === 'all'
          || card.getAttribute('data-category') === selectedCategory;
        card.classList.toggle('hidden', !matches);
      });
    });
  });
})();
