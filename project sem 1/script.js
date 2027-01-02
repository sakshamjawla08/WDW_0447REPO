
let cart = [];

// Add product to cart
function addToCart(name, price) {

    const existingProduct = cart.find(
        item => item.name === name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    alert(name + " added to cart!");
}

// Update cart display
function updateCart() {

    const cartItems = document.getElementById("cart-items");

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    }

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>
                    ${item.name} -
                    ₹${item.price} × ${item.quantity}
                </span>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;

    document.getElementById("cart-count").innerText = count;
}

// Remove product
function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}

// Search products
function searchProducts() {

    let searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    let products = document.querySelectorAll(
        ".product-card"
    );

    products.forEach(product => {

        let name = product
            .querySelector("h3")
            .innerText.toLowerCase();

        product.style.display =
            name.includes(searchValue) ? "block" : "none";
    });
}

// Filter products by category
function filterCategory(category) {

    let products = document.querySelectorAll(
        ".product-card"
    );

    products.forEach(product => {

        let productCategory =
            product.getAttribute("data-category");

        if (
            category === "All" ||
            productCategory === category
        ) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });

    document.getElementById("search").value = "";
}

// Checkout demonstration
function checkout() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    alert(
        "Order placed successfully!\n" +
        "Total Amount: ₹" +
        document.getElementById("total").innerText
    );

    cart = [];

    updateCart();
}
