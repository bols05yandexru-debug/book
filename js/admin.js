function checkAdmin() {
  const currentUser = getCurrentUser();

  if (!currentUser || currentUser.role !== "admin") {
    alert("Доступ только для администратора");
    window.location.href = "auth.html";
    return false;
  }

  return true;
}

function renderAdminBooks() {
  const books = getBooks();
  const container = document.getElementById("admin-books");
  if (!container) return;

  container.innerHTML = "";

  if (!books.length) {
    container.innerHTML = `<p class="admin-empty">Книг пока нет. Добавьте первую книгу через форму выше.</p>`;
    return;
  }

  books.forEach(book => {
    const div = document.createElement("div");
    div.className = "admin-card";

    div.innerHTML = `
      <h4>${escapeHTML(book.title)}</h4>
      <p><strong>Автор:</strong> ${escapeHTML(book.author)}</p>
      <p><strong>Цена:</strong> ${formatPrice(book.price)} ₽</p>
      <p><strong>Язык:</strong> ${escapeHTML(book.language)}</p>
      <p><strong>Категория:</strong> ${escapeHTML(book.category)}</p>
      <div class="admin-actions">
        <button class="admin-edit" type="button" onclick="editBook(${Number(book.id)})">Редактировать</button>
        <button class="admin-delete" type="button" onclick="deleteBook(${Number(book.id)})">Удалить</button>
      </div>
    `;

    container.appendChild(div);
  });
}

function getBookFormData() {
  return {
    id: document.getElementById("book-id").value,
    title: document.getElementById("title").value.trim(),
    author: document.getElementById("author").value.trim(),
    price: Number(document.getElementById("price").value),
    language: document.getElementById("language").value.trim(),
    category: document.getElementById("category").value.trim(),
    image: document.getElementById("image").value.trim(),
    description: document.getElementById("description").value.trim()
  };
}

function saveBook() {
  const formData = getBookFormData();

  if (!formData.title || !formData.author || !formData.language || !formData.category) {
    alert("Заполните название, автора, язык и категорию");
    return;
  }

  if (!Number.isFinite(formData.price) || formData.price <= 0) {
    alert("Введите корректную цену больше 0");
    return;
  }

  const books = getBooks();
  const bookData = {
    title: formData.title,
    author: formData.author,
    price: formData.price,
    language: formData.language,
    category: formData.category,
    image: formData.image,
    description: formData.description
  };

  if (formData.id) {
    const id = Number(formData.id);
    const index = books.findIndex(book => Number(book.id) === id);

    if (index !== -1) {
      books[index] = { ...books[index], ...bookData, id };
    }
  } else {
    books.push({
      id: Date.now(),
      ...bookData
    });
  }

  saveBooksToStorage(books);
  clearForm();
  renderAdminBooks();
  alert("Книга сохранена");
}

function editBook(id) {
  const books = getBooks();
  const book = books.find(item => Number(item.id) === Number(id));
  if (!book) return;

  document.getElementById("book-id").value = book.id;
  document.getElementById("title").value = book.title || "";
  document.getElementById("author").value = book.author || "";
  document.getElementById("price").value = book.price || "";
  document.getElementById("language").value = book.language || "";
  document.getElementById("category").value = book.category || "";
  document.getElementById("image").value = book.image || "";
  document.getElementById("description").value = book.description || "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteBook(id) {
  const book = getBooks().find(item => Number(item.id) === Number(id));
  const title = book ? ` «${book.title}»` : "";

  if (!confirm(`Удалить книгу${title}?`)) return;

  const books = getBooks().filter(bookItem => Number(bookItem.id) !== Number(id));
  saveBooksToStorage(books);
  renderAdminBooks();
}

function clearForm() {
  document.getElementById("book-id").value = "";
  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("price").value = "";
  document.getElementById("language").value = "";
  document.getElementById("category").value = "";
  document.getElementById("image").value = "";
  document.getElementById("description").value = "";
}

function logoutAdmin() {
  clearCurrentUser();
  window.location.href = "auth.html";
}

function initAdminPage() {
  if (!checkAdmin()) return;
  renderAdminBooks();
}

document.addEventListener("DOMContentLoaded", initAdminPage);
