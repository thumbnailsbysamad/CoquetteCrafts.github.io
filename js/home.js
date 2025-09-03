document.addEventListener('DOMContentLoaded', () => {
    // --- "Add to Cart" and "Wishlist" Functionality (Client-side only for now) ---
    const cartCountSpan = document.querySelector('.cart-count');
    const wishlistCountSpan = document.querySelector('.wishlist-count');

    let cartItemCount = 0;
    let wishlistItemCount = 0;

    // Load counts from localStorage if available
    if (localStorage.getItem('cartCount')) {
        cartItemCount = parseInt(localStorage.getItem('cartCount'));
        cartCountSpan.textContent = `(${cartItemCount})`;
    }
    if (localStorage.getItem('wishlistCount')) {
        wishlistItemCount = parseInt(localStorage.getItem('wishlistCount'));
        wishlistCountSpan.textContent = `(${wishlistItemCount})`;
    }


    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = e.currentTarget.dataset.productId;
            alert(`"${productId}" added to cart! (This is a frontend placeholder)`); // User feedback
            cartItemCount++;
            cartCountSpan.textContent = `(${cartItemCount})`;
            localStorage.setItem('cartCount', cartItemCount); // Save to local storage
            // In a real app, this would send a request to your backend
        });
    });

    document.querySelectorAll('.wishlist').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = e.currentTarget.dataset.productId;
            alert(`"${productId}" added to wishlist! (This is a frontend placeholder)`); // User feedback
            wishlistItemCount++;
            wishlistCountSpan.textContent = `(${wishlistItemCount})`;
            localStorage.setItem('wishlistCount', wishlistItemCount); // Save to local storage
            // In a real app, this would send a request to your backend
        });
    });

    // --- Newsletter Signup (Client-side only for now) ---
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default form submission
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;
            if (email) {
                alert(`Thank you for subscribing, ${email}! (This is a frontend placeholder)`);
                emailInput.value = ''; // Clear input field
                // In a real app, this would send 'email' to your backend's newsletter subscription endpoint
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }

    // --- Dynamic Content Placeholders ---
    // In a real application, the product grids and Instagram feed would be populated
    // by fetching data from your backend. For this frontend-only step,
    // we use the hardcoded HTML placeholders.
    // When backend integration happens, this JS would make fetch requests and
    // dynamically create product cards, e.g.:
    /*
    async function loadProducts(targetElementId, type) {
        // This part will be enabled when we integrate the backend
        // const response = await fetch(`/api/products?type=${type}`);
        // const products = await response.json();
        // const gridElement = document.getElementById(targetElementId);
        // gridElement.innerHTML = products.map(product => `...product card HTML...`).join('');
    }
    // loadProducts('featured-products-grid', 'featured');
    // loadProducts('latest-products-grid', 'latest');
    */
});