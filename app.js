```javascript
// ==========================================
// THE GOLDEN CRUST - JAVASCRIPT
// ==========================================


// 1. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");

        const isExpanded = navLinks.classList.contains("show");
        menuToggle.setAttribute("aria-expanded", isExpanded);
    });
}


// 2. DARK AND LIGHT MODE
const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("goldenCrustTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        const currentTheme = document.body.classList.contains("dark")
            ? "dark"
            : "light";

        localStorage.setItem("goldenCrustTheme", currentTheme);
    });
}


// 3. FOOTER CURRENT YEAR
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 4. PRODUCT SECTION
const productsContainer = document.getElementById("productsContainer");
const productSearch = document.getElementById("productSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const productMessage = document.getElementById("productMessage");

let allProducts = [];
let selectedCategory = "all";


// Create one product card
function createProductCard(product) {

    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    // Show a fallback if an image is missing
    image.addEventListener("error", () => {
        image.alt = `${product.name} image unavailable`;
    });

    const info = document.createElement("div");
    info.className = "product-info";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = `Rs. ${Number(product.price).toLocaleString("en-PK")}`;

    info.append(name, description, price);
    card.append(image, info);

    return card;
}


// Display products
function displayProducts(products) {

    if (!productsContainer) return;

    productsContainer.replaceChildren();

    if (products.length === 0) {
        productMessage.textContent = "No products found. Try another search.";
        return;
    }

    productMessage.textContent = "";

    products.forEach(product => {
        const card = createProductCard(product);
        productsContainer.append(card);
    });
}


// Search and category filtering
function filterProducts() {

    const searchText = productSearch
        ? productSearch.value.toLowerCase().trim()
        : "";

    const filteredProducts = allProducts.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}


// Load products from JSON
async function loadProducts() {

    if (!productsContainer) return;

    try {

        const response = await fetch("data/items.json");

        if (!response.ok) {
            throw new Error("Unable to load products.");
        }

        allProducts = await response.json();

        displayProducts(allProducts);

    } catch (error) {

        productMessage.textContent =
            "Products could not be loaded. Please try again later.";

        console.error("Product loading error:", error);
    }
}


// Search event
if (productSearch) {
    productSearch.addEventListener("input", filterProducts);
}


// Category filter events
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterProducts();
    });

});


// Start product loading
loadProducts();


// 5. CONTACT FORM VALIDATION
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        formMessage.textContent =
            "Thank you! Your message has been received.";

        formMessage.style.color = "green";

        contactForm.reset();

    });
}
```