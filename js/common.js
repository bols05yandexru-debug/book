const BOOKWORLD_DEFAULT_BOOKS = [
  {
    id: 1,
    title: "War and Peace",
    author: "Leo Tolstoy",
    price: 1200,
    language: "English",
    category: "Классика",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80",
    description: "A masterpiece of world literature about Russian society during Napoleonic era."
  },
  {
    id: 2,
    title: "Война и мир",
    author: "Лев Толстой",
    price: 950,
    language: "Русский",
    category: "Классика",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80",
    description: "Величайший роман о русском обществе в эпоху войны с Наполеоном."
  },
  {
    id: 3,
    title: "Don Quixote",
    author: "Miguel de Cervantes",
    price: 890,
    language: "Español",
    category: "Классика",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80",
    description: "La historia épica del ingenioso hidalgo de la Mancha."
  },
  {
    id: 4,
    title: "The Master and Margarita",
    author: "Mikhail Bulgakov",
    price: 1050,
    language: "English",
    category: "Фантастика",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80",
    description: "A magical realist masterpiece blending satire and supernatural."
  },
  {
    id: 5,
    title: "Мастер и Маргарита",
    author: "Михаил Булгаков",
    price: 850,
    language: "Русский",
    category: "Фантастика",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80",
    description: "Шедевр русской литературы, сочетающий сатиру и мистику."
  },
  {
    id: 6,
    title: "One Hundred Years of Solitude",
    author: "Gabriel García Márquez",
    price: 1100,
    language: "English",
    category: "Фантастика",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80",
    description: "The epic story of the Buendía family in the mythical town of Macondo."
  },
  {
    id: 7,
    title: "Краткая история времени",
    author: "Стивен Хокинг",
    price: 990,
    language: "Русский",
    category: "Наука",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
    description: "Популярное введение в космологию, чёрные дыры и устройство Вселенной."
  },
  {
    id: 8,
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    price: 760,
    language: "Français",
    category: "Детская",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=80",
    description: "Un conte philosophique tendre et poétique pour lecteurs de tout âge."
  },
  {
    id: 9,
    title: "Die Verwandlung",
    author: "Franz Kafka",
    price: 820,
    language: "Deutsch",
    category: "Классика",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",
    description: "Kafkas berühmte Erzählung über Einsamkeit, Familie und Verwandlung."
  },
  {
    id: 10,
    title: "Atomic Habits",
    author: "James Clear",
    price: 1280,
    language: "English",
    category: "Бизнес",
    image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=900&q=80",
    description: "A practical guide to building better habits through small daily changes."
  },
  {
    id: 11,
    title: "Harry Potter y la piedra filosofal",
    author: "J. K. Rowling",
    price: 1180,
    language: "Español",
    category: "Детская",
    image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&w=900&q=80",
    description: "La primera aventura mágica de Harry Potter en Hogwarts."
  },
  {
    id: 12,
    title: "L'Art de la guerre",
    author: "Sun Tzu",
    price: 700,
    language: "Français",
    category: "Бизнес",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=900&q=80",
    description: "Un classique stratégique souvent appliqué au management et aux décisions."
  }
];

function readStorage(key, fallbackValue) {
  try {
    const rawValue = localStorage.getItem(key);
    if (rawValue === null) return fallbackValue;
    return JSON.parse(rawValue);
  } catch (error) {
    console.warn(`Не удалось прочитать localStorage[${key}]`, error);
    return fallbackValue;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Не удалось сохранить localStorage[${key}]`, error);
  }
}

function cloneDefaultBooks() {
  return BOOKWORLD_DEFAULT_BOOKS.map(book => ({ ...book }));
}

function getBooks() {
  let books = readStorage("books", null);

  if (!Array.isArray(books) || books.length === 0) {
    books = cloneDefaultBooks();
    writeStorage("books", books);
  }

  return books.map(book => ({
    ...book,
    id: Number(book.id),
    price: Number(book.price) || 0
  }));
}

function saveBooksToStorage(books) {
  writeStorage("books", books);
}

function getUsers() {
  const users = readStorage("users", []);
  return Array.isArray(users) ? users : [];
}

function saveUsers(users) {
  writeStorage("users", users);
}

function getCurrentUser() {
  const user = readStorage("currentUser", null);
  return user && typeof user === "object" ? user : null;
}

function saveCurrentUser(user) {
  writeStorage("currentUser", user);
}

function clearCurrentUser() {
  localStorage.removeItem("currentUser");
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatPrice(value) {
  return Number(value || 0).toLocaleString("ru-RU");
}

function getCart() {
  const cart = readStorage("cart", []);
  return Array.isArray(cart) ? cart : [];
}

function saveCartToStorage(cart) {
  writeStorage("cart", cart);
}
