
// =====================================
// 1. PRODUCT DATA
// =====================================

const initialProducts = [
    {
        id: 1,
        name: "Hydrating Cream",
        category: "Зволоження",
        description: "Крем для щоденного догляду за шкірою.",
        price: 450,
        icon: "🧴"
    },
    {
        id: 2,
        name: "Vitamin C Serum",
        category: "Сироватка",
        description: "Сироватка для підтримки сяйва шкіри.",
        price: 620,
        icon: "🧪"
    },
    {
        id: 3,
        name: "Gentle Cleanser",
        category: "Очищення",
        description: "М'який засіб для очищення обличчя.",
        price: 380,
        icon: "🫧"
    },
    {
        id: 4,
        name: "Daily Sunscreen",
        category: "Захист SPF",
        description: "Сонцезахисний засіб для щоденного використання.",
        price: 520,
        icon: "☀️"
    }
];

let products = [...initialProducts];
let filteredProducts = [...products];
let loadingTimer = null;

// =====================================
// 2. DOM ELEMENTS
// =====================================

const stateBlocks = document.querySelectorAll("[data-state]");
const stateButtons = document.querySelectorAll("[data-show-state]");

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const itemCounter = document.getElementById("itemCounter");

const refreshButton = document.getElementById("refreshButton");
const retryButton = document.getElementById("retryButton");
const resetButton = document.getElementById("resetButton");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

// =====================================
// 3. RENDER STATE
// =====================================

function renderState(stateName) {
    const validStates = ["loading", "content", "empty", "error"];

    if (!validStates.includes(stateName)) {
        console.error("Невідомий стан:", stateName);
        return;
    }

    if (loadingTimer !== null) {
        clearTimeout(loadingTimer);
        loadingTimer = null;
    }

    if (stateName === "content" && filteredProducts.length === 0) {
        stateName = "empty";
    }

    stateBlocks.forEach(block => {
        block.classList.toggle(
            "is-hidden",
            block.dataset.state !== stateName
        );
    });

    stateButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.showState === stateName
        );
    });

    updateCounter();
}

// =====================================
// 4. RENDER PRODUCTS
// =====================================

function renderProducts() {
    productsGrid.innerHTML = "";

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">${product.icon}</div>

            <span class="product-category">
                ${product.category}
            </span>

            <h3>${product.name}</h3>

            <p class="product-description">
                ${product.description}
            </p>

            <div class="product-bottom">
                <span class="product-price">
                    ${product.price} грн
                </span>

                <button
                    class="delete-button"
                    type="button"
                    data-delete-id="${product.id}"
                    aria-label="Видалити ${product.name}"
                >
                    Видалити
                </button>
            </div>
        `;

        productsGrid.appendChild(card);
    });
}

// =====================================
// 5. UPDATE COUNTER
// =====================================

function updateCounter() {
    const count = products.length;

    itemCounter.textContent = `${count} ${getWordForm(count)}`;
}

function getWordForm(number) {
    const lastTwo = number % 100;
    const last = number % 10;

    if (lastTwo >= 11 && lastTwo <= 14) {
        return "засобів";
    }

    if (last === 1) {
        return "засіб";
    }

    if (last >= 2 && last <= 4) {
        return "засоби";
    }

    return "засобів";
}

// =====================================
// 6. SEARCH AND FILTER
// =====================================

function filterProducts() {
    const query = searchInput.value.trim().toLowerCase();

    filteredProducts = products.filter(product => {
        return (
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        );
    });

    renderProducts();

    if (filteredProducts.length === 0) {
        renderState("empty");
    } else {
        renderState("content");
    }
}

searchInput.addEventListener("input", filterProducts);

// =====================================
// 7. DELETE PRODUCTS
// =====================================

productsGrid.addEventListener("click", event => {
    const deleteButton = event.target.closest("[data-delete-id]");

    if (!deleteButton) {
        return;
    }

    const productId = Number(deleteButton.dataset.deleteId);

    products = products.filter(product => {
        return product.id !== productId;
    });

    filterProducts();
});

// =====================================
// 8. RESET PRODUCTS
// =====================================

function resetProducts() {
    products = [...initialProducts];
    filteredProducts = [...products];

    searchInput.value = "";

    renderProducts();
    renderState("content");
}

resetButton.addEventListener("click", resetProducts);

// =====================================
// 9. ASYNCHRONOUS LOADING
// =====================================

function simulateLoading() {
    renderState("loading");

    loadingTimer = window.setTimeout(() => {
        filteredProducts = products.filter(product => {
            const query = searchInput.value.trim().toLowerCase();

            return (
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query)
            );
        });

        renderProducts();

        if (filteredProducts.length === 0) {
            renderState("empty");
        } else {
            renderState("content");
        }
    }, 1800);
}

// =====================================
// 10. BUTTON EVENTS
// =====================================

stateButtons.forEach(button => {
    button.addEventListener("click", () => {
        renderState(button.dataset.showState);
    });
});

refreshButton.addEventListener("click", simulateLoading);

retryButton.addEventListener("click", simulateLoading);

// =====================================
// 11. THEME SWITCHER
// =====================================

function toggleTheme() {
    const currentTheme = document.documentElement.dataset.theme;

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = newTheme;

    themeIcon.textContent = newTheme === "dark" ? "☀" : "☾";
    themeText.textContent = newTheme === "dark"
        ? "Світла тема"
        : "Темна тема";
}

themeToggle.addEventListener("click", toggleTheme);

// =====================================
// 12. INITIALIZATION
// =====================================

renderProducts();
updateCounter();
renderState("content");
