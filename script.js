// Initialize Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// 1. Sleek Toast Notification System
function showToast(message) {
    let toastContainer = document.getElementById("toast-container");
    if (!toastContainer) {
        toastContainer = document.createElement("div");
        toastContainer.id = "toast-container";
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;
    
    toastContainer.appendChild(toast);

    // Trigger reflow for animation
    setTimeout(() => { toast.classList.add("show"); }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 2. Upgraded Cart Logic (Handles Quantities)
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    
    localStorage.setItem("cart", JSON.stringify(cart));
    showToast(`${name} added to cart!`);
}

// 3. Display Cart with Quantities and Remove Function
function displayCart() {
    const el = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");
    if (!el) return;

    el.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        el.innerHTML = "<p>Your cart is empty.</p>";
        totalEl.innerText = "Total: ₹0";
        return;
    }

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        el.innerHTML += `
            <div class="cart-item">
                <div class="cart-info">
                    <strong>${item.name}</strong> 
                    <span>(x${item.quantity})</span>
                </div>
                <div class="cart-price">
                    ₹${itemTotal}
                    <button class="remove-btn" onclick="removeFromCart(${index})">✕</button>
                </div>
            </div>
        `;
    });
    
    totalEl.innerText = `Total: ₹${total}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Order
function placeOrder() {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }
    showToast("Order placed successfully! Redirecting...");
    localStorage.removeItem("cart");
    setTimeout(() => { location.reload(); }, 2000);
}

// ✅ FINAL LOGIN FIX (Connected to Express/MongoDB Backend)
function login(event) {
    event.preventDefault();

    // Pulling from the correct HTML IDs
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPass").value;

    fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.message.includes("Login successful")) { 
            showToast("Login successful!");
            setTimeout(() => {
                window.location.href = "index.html"; // redirect
            }, 1500);
        } else {
            showToast(data.message || "Invalid credentials");
        }
    })
    .catch(err => {
        console.log(err);
        showToast("Server error");
    });
}

// ✅ SIGNUP FIX (Connected to Express/MongoDB Backend)
function signup(event) {
    if(event) event.preventDefault();

    // Pulling from the correct HTML IDs
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPass").value;

    fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.message.includes("registered successfully")) {
            showToast("Account created! Please login.");
            setTimeout(() => { window.location.href = "login.html"; }, 1500);
        } else {
            showToast(data.message);
        }
    })
    .catch(err => {
        console.log(err);
        showToast("Server error");
    });
}

// Run display cart if on cart page
displayCart();

// 4. Scroll Reveal Animation
const revealElements = document.querySelectorAll(".reveal, .gourmet-item, .category-card, .card, .company, .top-picks-item");

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
    });
}, revealOptions);

revealElements.forEach(el => {
    el.classList.add("hidden");
    revealOnScroll.observe(el);
});