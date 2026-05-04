function updateReviewsCartCounter() {
  const cartCount = document.getElementById("cart-count");
  if (!cartCount) return;

  const totalItems = getCart().reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  cartCount.textContent = totalItems;
}

function attachReviewsSearchHandler() {
  const searchInput = document.getElementById("reviews-search");
  if (!searchInput) return;

  searchInput.addEventListener("keydown", event => {
    if (event.key !== "Enter") return;

    const query = searchInput.value.trim();
    const target = query ? `index.html?q=${encodeURIComponent(query)}#books-section` : "index.html#books-section";
    window.location.href = target;
  });
}

function initReviewsPage() {
  updateReviewsCartCounter();
  attachReviewsSearchHandler();
}

document.addEventListener("DOMContentLoaded", initReviewsPage);
