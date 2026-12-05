const searchInput = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.listing-card')];
const filters = [...document.querySelectorAll('.filter-chip')];
const emptyState = document.getElementById('emptyState');
let activeCategory = 'All';

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = activeCategory === 'All' || card.dataset.category === activeCategory;
    const haystack = (card.dataset.search + ' ' + card.textContent).toLowerCase();
    const show = matchesCategory && (!query || haystack.includes(query));
    card.hidden = !show;
    if (show) visible++;
  });
  emptyState.hidden = visible !== 0;
}
filters.forEach(button => button.addEventListener('click', () => {
  activeCategory =