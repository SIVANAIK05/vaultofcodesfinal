 // ========== DATA: BOOK CATALOG ==========
const books = [
  {
    id: 1,
    title: "Mastering Data Structures in C++",
    author: "Arjun Naik",
    price: 699,
    genre: "technology",
    rating: 4.7,
    image: "images/dsc.png",
    tagline: "Perfect for CS students and coding interviews.",
    description:
      "A practical, example-driven guide to arrays, linked lists, trees, graphs and algorithms, written for Indian computer science students.",
  },
  {
    id: 2,
    title: "Quantitative Aptitude for Competitive Exams",
    author: "R. S. Aggarwal",
    price: 580,
    genre: "exam-prep",
    rating: 4.6,
    image: " images/quantitative.png",
    tagline: "Essential for bank, SSC and campus placements.",
    description:
      "A comprehensive book covering quantitative aptitude topics with solved examples and practice sets for major competitive exams.",
  },
  {
    id: 3,
    title: "Concepts of Physics - Volume 1",
    author: "H. C. Verma",
    price: 650,
    genre: "exam-prep",
    rating: 4.8,
    image: " images/physics.png",
    tagline: "Trusted by generations of JEE aspirants.",
    description:
      "A classic reference for Class 11 physics and engineering entrance exams with numerical problems and clear explanations.",
  },   {
    id: 4,
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 349,
    genre: "fiction",
    rating: 4.4,
    image: " images/pride.jpg",
    tagline: "A timeless tale about following your dreams.",
    description:
      "The journey of Santiago, a shepherd boy, in search of treasure and purpose, told in a simple and inspiring narrative style.",
  },
  {
    id: 5,
    title: "Atomic Habits",
    author: "James Clear",
    price: 499,
    genre: "self-help",
    rating: 4.9,
    image: " images/atomic habits.jpg",
    tagline: "Small changes, remarkable results.",
    description:
      "A practical playbook on how tiny behavioural changes compound into life-changing outcomes, with science-backed frameworks.",
  },
  {
    id: 6,
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    price: 399,
    genre: "business",
    rating: 4.5,
    image: " images/richdad poor dad.png",
    tagline: "Mindset shift from employee to investor.",
    description:
      "A personal finance classic explaining assets, liabilities, and how to think differently about money and wealth creation.",
  },
  {
    id: 7,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    price: 320,
    genre: "classic",
    rating: 4.6,
    image: " images/pride.jpg",
    tagline: "A witty romantic drama set in Regency England.",
    description:
      "Elizabeth Bennet navigates love, class and family expectations in one of the most beloved classics of English literature.",
  },
  {
    id: 8,
    title: "Operating System Concepts",
    author: "Silberschatz",
    price: 799,
    genre: "technology",
    rating: 4.5,
    image:  "images/operatin.png    ",
    tagline: "The standard text for OS fundamentals.",
    description:
      "A detailed introduction to processes, memory management, file systems and concurrency for computer science students.",
  },
];

// ========== CART STORAGE HELPERS ==========
const CART_KEY = "naiks_central_cart";

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const label = document.getElementById("cart-count");
  if (!label) return;
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  label.textContent = totalQty;
}

// ========== CATALOG RENDERING ==========
function setupCatalog() {
  const grid = document.getElementById("book-grid");
  if (!grid) return;

  const searchInput = document.getElementById("search-input");
  const genreFilter = document.getElementById("genre-filter");
  const sortSelect = document.getElementById("sort-select");

  function applyFilters() {
    let list = [...books];

    const searchTerm = (searchInput.value || "").toLowerCase().trim();
    const genreValue = genreFilter.value;
    const sortValue = sortSelect.value;

    if (searchTerm) {
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(searchTerm) ||
          b.author.toLowerCase().includes(searchTerm)
      );
    }

    if (genreValue !== "all") {
      list = list.filter((b) => b.genre === genreValue);
    }

    switch (sortValue) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    renderBookGrid(list, grid);
  }

  searchInput.addEventListener("input", applyFilters);
  genreFilter.addEventListener("change", applyFilters);
  sortSelect.addEventListener("change", applyFilters);

  // Delegated click handler for buttons inside cards
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    if (!id) return;

    if (btn.dataset.action === "details") {
      openBookDetail(id);
    } else if (btn.dataset.action === "add") {
      addToCart(id);
    }
  });

  applyFilters();
}

function renderBookGrid(list, grid) {
  grid.innerHTML = "";
  if (!list.length) {
    grid.innerHTML = `<p>No books found for this search/filter.</p>`;
    return;
  }

  list.forEach((book) => {
    const card = document.createElement("article");
    card.className = "book-card";
    card.innerHTML = `
      <img src="${book.image}" alt="${book.title}" class="book-cover" loading="lazy">
      <h3 class="book-title">${book.title}</h3>
      <p class="book-author">${book.author}</p>
      <div class="book-meta">
        <span class="book-price">₹${book.price}</span>
        <span class="book-rating">★ ${book.rating.toFixed(1)}</span>
      </div>
      <p class="book-tagline">${book.tagline}</p>
      <div class="book-actions">
        <button class="btn-secondary" data-id="${book.id}" data-action="details">View Details</button>
        <button class="btn-outline" data-id="${book.id}" data-action="add">Add to Cart</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ========== BOOK DETAIL PAGE ==========
function setupBookDetail() {
  const container = document.getElementById("book-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || null;
  const book = books.find((b) => b.id === id) || books[0];

  container.innerHTML = `
    <div>
      <img src="${book.image}" alt="${book.title}" loading="lazy">
    </div>
    <div class="book-detail-main">
      <div class="badge-row">
        <span class="badge badge-primary">${formatGenre(book.genre)}</span>
        <span class="badge">★ ${book.rating.toFixed(1)} rating</span>
      </div>
      <h1>${book.title}</h1>
      <h2>by ${book.author}</h2>
      <p class="book-desc">${book.description}</p>
      <p class="book-detail-price">₹${book.price}</p>
      <div class="book-detail-actions">
        <button class="btn btn-primary" id="detail-add-btn">Add to Cart</button>
        <a href="index.html#catalog" class="btn btn-secondary">Back to Catalog</a>
      </div>
    </div>
  `;

  document
    .getElementById("detail-add-btn")
    .addEventListener("click", () => addToCart(book.id));
}

function formatGenre(genre) {
  switch (genre) {
    case "exam-prep":
      return "Exam Prep";
    case "self-help":
      return "Self-Help";
    default:
      return genre.charAt(0).toUpperCase() + genre.slice(1);
  }
}

// ========== CART PAGE ==========
function setupCartPage() {
  const container = document.getElementById("cart-items");
  if (!container) return;

  const countLabel = document.getElementById("cart-items-count");
  const subtotalEl = document.getElementById("cart-subtotal");
  const taxEl = document.getElementById("cart-tax");
  const totalEl = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkout-btn");

  function renderCart() {
    const cart = getCart();
    container.innerHTML = "";

    if (!cart.length) {
      container.innerHTML = `<p style="padding:1rem;">Your cart is empty. Start adding books from the catalog.</p>`;
      if (countLabel) countLabel.textContent = "No items in cart.";
      subtotalEl.textContent = "0";
      taxEl.textContent = "0";
      totalEl.textContent = "0";
      return;
    }

    let subtotal = 0;
    let totalItems = 0;

    cart.forEach((item) => {
      const book = books.find((b) => b.id === item.id);
      if (!book) return;
      const lineTotal = book.price * item.qty;
      subtotal += lineTotal;
      totalItems += item.qty;

      const row = document.createElement("div");
      row.className = "cart-item-row";
      row.innerHTML = `
        <img src="${book.image}" alt="${book.title}" class="cart-item-cover" loading="lazy">
        <div>
          <div class="cart-item-title">${book.title}</div>
          <div class="cart-item-meta">${book.author} • ₹${book.price} per copy</div>
          <div class="cart-qty">
            <button class="qty-btn" data-id="${book.id}" data-action="dec">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-id="${book.id}" data-action="inc">+</button>
            <button class="remove-link" data-id="${book.id}" data-action="remove">Remove</button>
          </div>
        </div>
        <div class="cart-item-price">
          ₹${lineTotal.toFixed(2)}
        </div>
      `;
      container.appendChild(row);
    });

    if (countLabel) {
      countLabel.textContent = `${totalItems} item(s) in cart.`;
    }
    const tax = subtotal * 0.05;
    const grandTotal = subtotal + tax;

    subtotalEl.textContent = subtotal.toFixed(2);
    taxEl.textContent = tax.toFixed(2);
    totalEl.textContent = grandTotal.toFixed(2);
  }

  container.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;
    if (!id || !action) return;

    if (action === "inc") changeCartQty(id, +1);
    if (action === "dec") changeCartQty(id, -1);
    if (action === "remove") removeFromCart(id);

    renderCart();
  });

  checkoutBtn.addEventListener("click", () => {
    alert(
      "Checkout simulated for Naiks Central Book Store project.\nIn a real system, this would integrate with a payment gateway."
    );
  });

  renderCart();
}

function changeCartQty(id, delta) {
  const cart = getCart();
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    const filtered = cart.filter((i) => i.id !== id);
    saveCart(filtered);
  } else {
    saveCart(cart);
  }
}

function removeFromCart(id) {
  const cart = getCart().filter((i) => i.id !== id);
  saveCart(cart);
}

// ========== CART MUTATIONS ==========
function addToCart(id) {
  const cart = getCart();
  const existing = cart.find((i) => i.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart(cart);
  alert("Book added to cart.");
}

// ========== BOOK DETAIL NAVIGATION ==========
function openBookDetail(id) {
  window.location.href = `book.html?id=${id}`;
}

// ========== COMMON INIT ==========
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  updateCartCount();
  setupCatalog();
  setupBookDetail();
  setupCartPage();
});
