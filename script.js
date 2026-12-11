const SUPABASE_URL = 'https://evltlfucfzngmoeupkpr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_dVtQ3iHHwSBmqj59K8gq-w_8KMVbPtX';

const searchInput = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.listing-card')];
const filters = [...document.querySelectorAll('.filter-chip')];
const emptyState = document.getElementById('emptyState');

let activeCategory = 'All';

function applyFilters() {
  if (!searchInput || !emptyState) return;

  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;

  cards.forEach(card => {
    const matchesCategory =
      activeCategory === 'All' ||
      card.dataset.category === activeCategory;

    const haystack =
      (card.dataset.search + ' ' + card.textContent).toLowerCase();

    const show = matchesCategory &&
      (!query || haystack.includes(query));

    card.hidden = !show;
    if (show) visible++;
  });

  emptyState.hidden = visible !== 0;
}

filters.forEach(button => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.category;

    filters.forEach(item => {
      item.classList.toggle('active', item === button);
    });

    applyFilters();
  });
});

const searchForm = document.getElementById('searchForm');

if (searchForm) {
  searchForm.addEventListener('submit', event => {
    event.preventDefault();
    applyFilters();

    document.getElementById('explore').scrollIntoView({
      behavior: 'smooth'
    });
  });
}

if (searchInput) {
  searchInput.addEventListener('input', applyFilters);
}

const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

const listingForm = document.getElementById('listingForm');

if (listingForm) {
  listingForm.addEventListener('submit', async event => {
    event.preventDefault();

    const button = listingForm.querySelector('button[type="submit"]');

    button.disabled = true;
    button.textContent = 'Submitting...';

    try {
      const name = document.getElementById('listingName').value.trim();
      const category = document.getElementById('listingCategory').value;
      const city = document.getElementById('listingCity').value.trim();
      const phone = document.getElementById('listingPhone').value.trim();
      const description = document.getElementById('listingDescription').value.trim();
      const link = document.getElementById('listingLink').value.trim() || null;

      const headers = {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + SUPABASE_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      };

      const listingResponse = await fetch(
        SUPABASE_URL + '/rest/v1/listings',
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            business_name: name,
            category: category,
            city: city,
            description: description,
            public_link: link
          })
        }
      );

      if (!listingResponse.ok) {
        throw new Error('Listing could not be saved. Please try again.');
      }

      const listingData = await listingResponse.json();
      const listing = listingData[0];

      const contactResponse = await fetch(
        SUPABASE_URL + '/rest/v1/listing_contacts',
        {
          method: 'POST',
          headers: {
  ...headers,
  'Prefer': 'return=minimal'
},
          body: JSON.stringify({
            listing_id: listing.id,
            phone: phone
          })
        }
      );

      if (!contactResponse.ok) {
        throw new Error('Listing saved, but contact details could not be saved. Please contact support.');
      }

      alert('Your GrowSpot listing has been submitted successfully!');
      listingForm.reset();

    } catch (error) {
      alert(error.message);
    } finally {
      button.disabled = false;
      button.textContent = 'Submit listing ↗';
    }
  });
}
