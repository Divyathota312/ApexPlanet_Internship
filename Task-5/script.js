document.addEventListener('DOMContentLoaded', () => {

    // Define a conversion rate
    const USD_TO_INR_RATE = 80;

    // --- Shopping Cart Logic ---
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Update Cart Count in Navbar
    function updateCartCount() {
        const cartCountElement = document.getElementById('cart-count');
        if (cartCountElement) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountElement.textContent = totalItems;
        }
    }

    // Add Item to Cart
    function addToCart(productId) {
        fetch(`https://fakestoreapi.com/products/${productId}`)
            .then(res => res.json())
            .then(product => {
                const existingItem = cart.find(item => item.id === product.id);
                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    // Store the base price in USD as provided by the API
                    cart.push({
                        id: product.id,
                        title: product.title,
                        price: product.price, // Base price in USD
                        image: product.image,
                        quantity: 1
                    });
                }
                saveCart();
                updateCartCount();
                alert('Product added to cart!');
            });
    }

    // Save Cart to Local Storage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    // Remove Item from Cart
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        updateCartCount();
        displayCartItems(); 
        displayCartTotal(); 
    }

    // Display Cart Items
    function displayCartItems() {
        const cartContainer = document.getElementById('cart-container');
        if (!cartContainer) return; 

        cartContainer.innerHTML = '';
        if (cart.length === 0) {
            cartContainer.innerHTML = '<p>Your cart is empty.</p>';
            return;
        }

        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            // Apply conversion rate for display
            const convertedPrice = (item.price * USD_TO_INR_RATE * item.quantity).toFixed(2);
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <h3 class="cart-item-title">${item.title}</h3>
                    <p class="cart-item-price">₹${convertedPrice} (Qty: ${item.quantity})</p>
                </div>
                <button class="btn-danger remove-btn" data-id="${item.id}">Remove</button>
            `;
            cartContainer.appendChild(itemElement);
        });

        document.querySelectorAll('.remove-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = Number(e.target.dataset.id);
                removeFromCart(productId);
            });
        });
    }

    // Display Cart Total
    function displayCartTotal() {
        const cartTotalElement = document.getElementById('cart-total');
        if (!cartTotalElement) return;

        // Apply conversion rate for total calculation
        const total = cart.reduce((sum, item) => sum + (item.price * USD_TO_INR_RATE * item.quantity), 0);
        cartTotalElement.textContent = `Total: ₹${total.toFixed(2)}`;
    }
    
    // Clear Cart
    const clearCartBtn = document.getElementById('clear-cart-btn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            cart = [];
            saveCart();
            updateCartCount();
            displayCartItems();
            displayCartTotal();
        });
    }

    // --- Shop Page Logic ---
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
        fetchProducts();
    }

    async function fetchProducts() {
        try {
            const response = await fetch('https://fakestoreapi.com/products');
            const products = await response.json();
            displayProducts(products);
        } catch (error) {
            productGrid.innerHTML = '<p>Failed to load products. Please try again later.</p>';
            console.error('Error fetching products:', error);
        }
    }

    function displayProducts(products) {
        productGrid.innerHTML = ''; 
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            // Apply conversion rate for display
            const convertedPrice = (product.price * USD_TO_INR_RATE).toFixed(2);
            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <p class="product-price">₹${convertedPrice}</p>
                    <button class="btn-primary add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                </div>
            `;
            productGrid.appendChild(card);
        });

        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = Number(e.target.dataset.id);
                addToCart(productId);
            });
        });
    }

    // --- Checkout Page Logic ---
    const summaryItemList = document.getElementById('summary-item-list');
    const summaryTotal = document.getElementById('summary-total');
    const checkoutForm = document.getElementById('checkout-form');

    function displayCheckoutSummary() {
        if (!summaryItemList) return; 

        summaryItemList.innerHTML = '';
        let total = 0;
        
        if (cart.length === 0) {
            summaryItemList.innerHTML = '<p>No items in cart.</p>';
            return;
        }
        
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            // Apply conversion rate for display
            const convertedPrice = (item.price * USD_TO_INR_RATE * item.quantity).toFixed(2);
            itemElement.className = 'summary-item';
            itemElement.innerHTML = `
                <span class="summary-item-name">${item.title} (x${item.quantity})</span>
                <span class="summary-item-price">₹${convertedPrice}</span>
            `;
            summaryItemList.appendChild(itemElement);
            // Apply conversion rate for total calculation
            total += (item.price * USD_TO_INR_RATE * item.quantity);
        });
        
        summaryTotal.textContent = `Total: ₹${total.toFixed(2)}`;
    }

    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            if (!name || !email) {
                alert('Please fill out all required fields.');
                return;
            }

            alert('Order placed successfully! Thank you for your purchase.');
            cart = [];
            saveCart();
            updateCartCount();
            
            window.location.href = 'index.html';
        });
    }

    // --- Initial Page Load ---
    updateCartCount();
    displayCartItems();
    displayCartTotal();
    displayCheckoutSummary();
});