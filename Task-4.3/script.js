document.addEventListener('DOMContentLoaded', () => {
    // Sample product data with real images
   // Replace the existing products array with this one
const products = [
    { id: 1, name: "Laptop Pro", category: "electronics", price: 1200, rating: 4.8, image: "4.1.1.jpeg" },
    { id: 2, name: "Smartphone X", category: "electronics", price: 800, rating: 4.5, image: "4.1.2.jpeg" },
    { id: 3, name: "Classic T-Shirt", category: "apparel", price: 25, rating: 4.2, image: "4.1.3.jpeg" },
    { id: 4, name: "Running Shoes", category: "apparel", price: 90, rating: 4.6, image: "4.1.4.jpeg" },
    { id: 5, name: "Coffee Maker", category: "homegoods", price: 60, rating: 4.7, image: "4.1.5.jpeg" },
    { id: 6, name: "Wireless Headphones", category: "electronics", price: 150, rating: 4.9, image: "4.1.6.jpeg" },
    { id: 7, name: "Denim Jeans", category: "apparel", price: 70, rating: 4.4, image: "4.1.7.jpeg" },
    { id: 8, name: "Blender", category: "homegoods", price: 45, rating: 4.3, image: "4.1.8.webp" },
];

    const productGrid = document.getElementById('product-grid');
    const categoryFilter = document.getElementById('category-filter');
    const sortFilter = document.getElementById('sort-filter');

    // Function to render products to the page
    function renderProducts(productsToRender) {
        productGrid.innerHTML = ''; // Clear existing products
        productsToRender.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <span class="product-category">${product.category}</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">$${product.price}</span>
                    <span class="product-rating">Rating: ${product.rating} ★</span>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }

    // Function to filter and sort products
    function applyFiltersAndSort() {
        let filteredProducts = [...products];

        // Apply category filter
        const selectedCategory = categoryFilter.value;
        if (selectedCategory !== 'all') {
            filteredProducts = filteredProducts.filter(product => product.category === selectedCategory);
        }

        // Apply sorting
        const selectedSort = sortFilter.value;
        switch (selectedSort) {
            case 'price-asc':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'rating-desc':
                filteredProducts.sort((a, b) => b.rating - a.rating);
                break;
        }
        
        renderProducts(filteredProducts);
    }

    // Add event listeners to filters
    categoryFilter.addEventListener('change', applyFiltersAndSort);
    sortFilter.addEventListener('change', applyFiltersAndSort);

    // Initial render of all products
    renderProducts(products);
});