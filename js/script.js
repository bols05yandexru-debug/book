function normalizeCart(cartItems) {
  if (!Array.isArray(cartItems)) return [];

  return cartItems
    .filter(item => item && typeof item === "object" && Number(item.id))
    .map(item => ({
      ...item,
      id: Number(item.id),
      price: Number(item.price) || 0,
      quantity: Number(item.quantity) > 0 ? Number(item.quantity) : 1
    }));
}

const FALLBACK_BOOK_IMAGE = "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27900%27 height=%271200%27 viewBox=%270 0 900 1200%27%3E%3Crect width='900' height='1200' fill='%23f7eff3'/%3E%3Ctext x=%2750%25%27 y=%2748%25%27 text-anchor=%27middle%27 font-size=%2796%27 fill=%27%23f22793%27%3E%F0%9F%93%9A%3C/text%3E%3Ctext x=%2750%25%27 y=%2758%25%27 text-anchor=%27middle%27 font-family=%27Arial%27 font-size=%2748%27 fill=%27%23162b4d%27%3EBookWorld%3C/text%3E%3C/svg%3E";
let cart = normalizeCart(getCart());
let currentLanguage = "all";
let currentCategory = "all";
let currentSlide = 0;

function saveCart() {
  saveCartToStorage(cart);
}

function normalizeImageUrl(value) {
  const url = String(value || "").trim();
  if (!url) return FALLBACK_BOOK_IMAGE;

  try {
    const parsedUrl = new URL(url, window.location.href);
    if (["http:", "https:", "data:"].includes(parsedUrl.protocol)) {
      return url;
    }
  } catch (error) {
    return FALLBACK_BOOK_IMAGE;
  }

  return FALLBACK_BOOK_IMAGE;
}

function renderBooks(list) {
  const container = document.getElementById("books");
  if (!container) return;

  container.innerHTML = "";

  if (!list.length) {
    container.innerHTML = `
      <div class="faq-card empty-state">
        <h3>Ничего не найдено</h3>
        <p>Попробуйте изменить фильтры или поисковый запрос.</p>
      </div>
    `;
    return;
  }

  list.forEach(book => {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <div class="card-image-wrap">
        <img src="${escapeHTML(normalizeImageUrl(book.image))}" alt="${escapeHTML(book.title)}" loading="lazy" onerror="this.src='${FALLBACK_BOOK_IMAGE}'">
        <div class="book-lang">${escapeHTML(book.language)}</div>
      </div>

      <div class="card-body">
        <div class="book-category">${escapeHTML(book.category)}</div>
        <h3>${escapeHTML(book.title)}</h3>
        <div class="book-author">${escapeHTML(book.author)}</div>
        <div class="book-description">${escapeHTML(book.description || "")}</div>

        <div class="card-footer">
          <div class="book-price">${formatPrice(book.price)} ₽</div>
          <button class="buy-btn" type="button" onclick="addToCart(${Number(book.id)})">🛒 Купить</button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

function updateBooksView() {
  const books = getBooks();
  const searchInput = document.getElementById("search");
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

  const filtered = books.filter(book => {
    const byLanguage = currentLanguage === "all" || book.language === currentLanguage;
    const byCategory = currentCategory === "all" || book.category === currentCategory;

    const searchable = [
      book.title || "",
      book.author || "",
      book.description || "",
      book.language || "",
      book.category || ""
    ].join(" ").toLowerCase();

    return byLanguage && byCategory && searchable.includes(query);
  });

  renderBooks(filtered);

  const count = document.getElementById("books-count");
  if (count) count.textContent = filtered.length;
}

function filterBooks(language, btn) {
  currentLanguage = language;

  document.querySelectorAll(".filter-group:first-child .filter-buttons button").forEach(button => {
    button.classList.remove("active");
  });

  if (btn) btn.classList.add("active");
  updateBooksView();
}

function filterCategory(category, btn) {
  currentCategory = category;

  document.querySelectorAll(".filter-group:last-child .filter-buttons button").forEach(button => {
    button.classList.remove("active");
  });

  if (btn) btn.classList.add("active");
  updateBooksView();
}

function addToCart(id) {
  const books = getBooks();
  const book = books.find(item => Number(item.id) === Number(id));
  if (!book) return;

  const existing = cart.find(item => Number(item.id) === Number(id));

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      ...book,
      id: Number(book.id),
      price: Number(book.price) || 0,
      quantity: 1
    });
  }

  saveCart();
  updateCart();
}

function increaseQuantity(id) {
  const item = cart.find(entry => Number(entry.id) === Number(id));
  if (!item) return;

  item.quantity += 1;
  saveCart();
  updateCart();
}

function decreaseQuantity(id) {
  const item = cart.find(entry => Number(entry.id) === Number(id));
  if (!item) return;

  item.quantity -= 1;

  if (item.quantity <= 0) {
    cart = cart.filter(entry => Number(entry.id) !== Number(id));
  }

  saveCart();
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(entry => Number(entry.id) !== Number(id));
  saveCart();
  updateCart();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCart();
}

function updateCart() {
  const cartCount = document.getElementById("cart-count");
  const cartItems = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");
  const totalCountEl = document.getElementById("cart-total-count");

  const totalItems = cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const totalPrice = cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0);

  if (cartCount) cartCount.textContent = totalItems;
  if (totalEl) totalEl.textContent = formatPrice(totalPrice);
  if (totalCountEl) totalCountEl.textContent = totalItems;

  if (!cartItems) return;

  cartItems.innerHTML = "";

  if (!cart.length) {
    cartItems.innerHTML = `<div class="cart-empty">Корзина пока пуста</div>`;
    return;
  }

  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item";

    row.innerHTML = `
      <img class="cart-item-image" src="${escapeHTML(normalizeImageUrl(item.image))}" alt="${escapeHTML(item.title)}" loading="lazy" onerror="this.src='${FALLBACK_BOOK_IMAGE}'">

      <div class="cart-item-info">
        <div class="cart-item-title">${escapeHTML(item.title)}</div>
        <div class="cart-item-author">${escapeHTML(item.author)}</div>
        <div class="cart-item-price">${formatPrice(item.price)} ₽</div>

        <div class="cart-controls">
          <button class="qty-btn" type="button" onclick="decreaseQuantity(${Number(item.id)})" aria-label="Уменьшить количество">−</button>
          <span class="qty-value">${Number(item.quantity)}</span>
          <button class="qty-btn" type="button" onclick="increaseQuantity(${Number(item.id)})" aria-label="Увеличить количество">+</button>
        </div>
      </div>

      <div class="cart-item-side">
        <div class="cart-item-sum">${formatPrice(Number(item.price) * Number(item.quantity))} ₽</div>
        <button class="remove-btn" type="button" onclick="removeFromCart(${Number(item.id)})">Удалить</button>
      </div>
    `;

    cartItems.appendChild(row);
  });
}

function toggleCart(forceOpen = false) {
  const cartPanel = document.getElementById("cart");
  if (!cartPanel) return;

  if (forceOpen) {
    cartPanel.classList.remove("hidden");
    return;
  }

  cartPanel.classList.toggle("hidden");
}

function showSlide(index) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");

  if (!slides.length || !dots.length) return;

  currentSlide = ((Number(index) % slides.length) + slides.length) % slides.length;

  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  slides[currentSlide].classList.add("active");
  if (dots[currentSlide]) dots[currentSlide].classList.add("active");
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function goToSlide(index) {
  showSlide(index);
}

function attachSearchHandler() {
  const searchInput = document.getElementById("search");
  if (!searchInput) return;

  const params = new URLSearchParams(window.location.search);
  const query = params.get("q");
  if (query) searchInput.value = query;

  searchInput.addEventListener("input", updateBooksView);
}

function attachCheckoutHandler() {
  const checkoutBtn = document.querySelector(".checkout-btn");
  if (!checkoutBtn) return;

  checkoutBtn.addEventListener("click", () => {
    if (!cart.length) {
      alert("Корзина пуста");
      return;
    }

    alert("Заказ оформлен. Спасибо за покупку!");
    clearCart();
    toggleCart();
  });
}

function attachFooterSubscribeHandler() {
  const subscribeBtn = document.querySelector(".footer-subscribe-btn");
  const emailInput = document.querySelector(".footer-input");
  if (!subscribeBtn || !emailInput) return;

  subscribeBtn.addEventListener("click", () => {
    const email = normalizeEmail(emailInput.value);
    if (!email || !email.includes("@")) {
      alert("Введите корректный email для подписки");
      return;
    }

    emailInput.value = "";
    alert("Спасибо! Вы подписались на рассылку BookWorld.");
  });
}

function updateAuthNav() {
  const authLink = document.getElementById("auth-link");
  const logoutBtn = document.getElementById("logout-btn");
  const user = getCurrentUser();

  if (!authLink) return;

  if (!user) {
    authLink.textContent = "Вход";
    authLink.href = "auth.html";
    if (logoutBtn) logoutBtn.classList.add("hidden");
    return;
  }

  authLink.textContent = user.role === "admin" ? "Админ" : (user.name || "Профиль");
  authLink.href = user.role === "admin" ? "admin.html" : "auth.html";

  if (logoutBtn) {
    logoutBtn.classList.remove("hidden");
    logoutBtn.addEventListener("click", () => {
      clearCurrentUser();
      updateAuthNav();
    }, { once: true });
  }
}

function startSliderAutoPlay() {
  const slides = document.querySelectorAll(".slide");
  if (!slides.length) return;

  setInterval(nextSlide, 5000);
}

function initPage() {
  attachSearchHandler();
  attachCheckoutHandler();
  attachFooterSubscribeHandler();
  updateAuthNav();
  updateCart();
  updateBooksView();
  startSliderAutoPlay();

  if (window.location.hash === "#cart") {
    toggleCart(true);
  }
}

document.addEventListener("DOMContentLoaded", initPage);
