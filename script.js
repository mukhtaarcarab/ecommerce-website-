// FakeStore API URL
const API_URL = "https://fakestoreapi.com/products";

// Load Cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById("cart-count");
    if (cartCount) cartCount.textContent = count;
}

// Save Cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Add To Cart
function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    alert("is daji alaaptad waxa laguu dhigaya cart");
}

// Display Products on index.html
async function loadProducts() {
    if (!document.getElementById("product-list")) return;

    const response = await fetch(API_URL);
    const products = await response.json();

    const container = document.getElementById("product-list");

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}">
            <h3>${product.title}</h3>
            <p class="price">$${product.price}</p>
            <button class="add-btn">Add to Cart</button>
        `;

        card.querySelector(".add-btn").onclick = () => addToCart(product);

        container.appendChild(card);
    });

    updateCartCount();
}

// Display Cart Items on cart.html
function loadCart() {
    const cartContainer = document.getElementById("cart-items");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <img src="${item.image}">
            <div>
                <h3>${item.title}</h3>
                <p>$${item.price} x ${item.quantity}</p>
            </div>
        `;

        cartContainer.appendChild(div);
    });

    document.getElementById("total-price").textContent = total.toFixed(2);
}

// Run pages
loadProducts();
loadCart();
updateCartCount();
