const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];

const grid = document.querySelector("#productGrid");
const template = document.querySelector("#productTemplate");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const sortSelect = document.querySelector("#sortSelect");
const savedCount = document.querySelector(".saved-count");
let activeCategory = "All";
const savedItems = new Set();

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = products.filter(product => {
    const categoryMatch = activeCategory === "All" || product.category === activeCategory;
    const searchMatch = `${product.name} ${product.category} ${product.condition}`.toLowerCase().includes(query);
    return categoryMatch && searchMatch;
  });

  if (sortSelect.value === "low") visible.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "high") visible.sort((a, b) => b.price - a.price);

  grid.innerHTML = "";
  visible.forEach(product => {
    const card = template.content.cloneNode(true);
    const image = card.querySelector(".product-image");
    image.src = product.image;
    image.alt = product.name;
    card.querySelector(".condition-badge").textContent = product.condition;
    card.querySelector(".product-category").textContent = product.category;
    card.querySelector(".product-location").textContent = product.location;
    card.querySelector(".product-name").textContent = product.name;
    card.querySelector(".product-description").textContent = product.description || "";
    card.querySelector(".product-price strong").textContent = `$${product.price.toLocaleString()}`;
    card.querySelector(".product-price del").textContent = `$${product.retail.toLocaleString()} retail`;
    const favoriteButton = card.querySelector(".favorite-button");
    favoriteButton.dataset.id = product.id;
    favoriteButton.classList.toggle("saved", savedItems.has(product.id));
    favoriteButton.setAttribute("aria-label", savedItems.has(product.id) ? `Remove ${product.name} from saved items` : `Save ${product.name}`);
    grid.appendChild(card);
  });

  emptyState.hidden = visible.length > 0;
}

document.querySelectorAll(".category-tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".category-tab.active").classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

grid.addEventListener("click", event => {
  const button = event.target.closest(".favorite-button");
  if (!button) return;
  const id = Number(button.dataset.id);
  savedItems.has(id) ? savedItems.delete(id) : savedItems.add(id);
  savedCount.textContent = savedItems.size;
  savedCount.setAttribute("aria-label", `${savedItems.size} saved items`);
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

document.querySelector("[data-featured-category]").addEventListener("click", () => {
  const target = document.querySelector(`[data-category="${document.querySelector("[data-featured-category]").dataset.featuredCategory}"]`);
  target.click();
});

document.querySelector("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  document.querySelector("#formMessage").textContent = "You're in — keep an eye out for the good stuff.";
  form.reset();
});

renderProducts();

document.querySelectorAll(".category-tab").forEach(button => {
  const category = button.dataset.category;
  const count = category === "All" ? products.length : products.filter(product => product.category === category).length;
  button.querySelector("span").textContent = count;
});
