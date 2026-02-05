document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("search");
  const products = document.querySelectorAll("#product-list .card");

  if (search) {
    search.addEventListener("keyup", () => {
      const term = search.value.toLowerCase();
      products.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(term) ? "block" : "none";
      });
    });
  }

  // Example cookie
  document.cookie = "user=guest; path=/";
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const message = document.getElementById("formMessage");

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!name || !email || !password) {
        message.textContent = "All fields are required.";
        message.style.color = "red";
      } else if (!email.includes("@")) {
        message.textContent = "Please enter a valid email.";
        message.style.color = "red";
      } else if (password.length < 6) {
        message.textContent = "Password must be at least 6 characters.";
        message.style.color = "red";
      } else {
        message.textContent = "Registration successful (demo only).";
        message.style.color = "green";
      }
    });
  }
});