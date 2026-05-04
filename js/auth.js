function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function registerUser() {
  const name = document.getElementById("reg-name").value.trim();
  const email = normalizeEmail(document.getElementById("reg-email").value);
  const password = document.getElementById("reg-password").value.trim();

  if (!name || !email || !password) {
    alert("Заполните все поля");
    return;
  }

  if (!validateEmail(email)) {
    alert("Введите корректный email");
    return;
  }

  if (password.length < 4) {
    alert("Пароль должен быть не короче 4 символов");
    return;
  }

  const users = getUsers();
  const exists = users.find(user => normalizeEmail(user.email) === email);

  if (exists || email === "admin@bookworld.ru") {
    alert("Пользователь с таким email уже существует");
    return;
  }

  const newUser = {
    name,
    email,
    password,
    role: "user"
  };

  users.push(newUser);
  saveUsers(users);
  saveCurrentUser(newUser);

  alert("Регистрация успешна");
  window.location.href = "index.html";
}

function loginUser() {
  const email = normalizeEmail(document.getElementById("login-email").value);
  const password = document.getElementById("login-password").value.trim();

  if (!email || !password) {
    alert("Введите email и пароль");
    return;
  }

  if (email === "admin@bookworld.ru" && password === "admin123") {
    saveCurrentUser({
      name: "Администратор",
      email: "admin@bookworld.ru",
      role: "admin"
    });

    alert("Вход как администратор выполнен");
    window.location.href = "admin.html";
    return;
  }

  const users = getUsers();
  const user = users.find(u => normalizeEmail(u.email) === email && u.password === password);

  if (!user) {
    alert("Неверный логин или пароль");
    return;
  }

  saveCurrentUser(user);
  alert("Вход выполнен");
  window.location.href = "index.html";
}

function attachEnterSubmit() {
  document.querySelectorAll(".auth-box input").forEach(input => {
    input.addEventListener("keydown", event => {
      if (event.key !== "Enter") return;

      const box = input.closest(".auth-box");
      const button = box ? box.querySelector("button") : null;
      if (button) button.click();
    });
  });
}

document.addEventListener("DOMContentLoaded", attachEnterSubmit);
