document.addEventListener('DOMContentLoaded', () => {
    // --- Image Gallery Functionality ---
    const mainProductImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail');

    if (mainProductImage && thumbnails.length > 0) {
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', () => {
                // Set the main image src to the clicked thumbnail's src
                mainProductImage.src = thumbnail.src;
                // Update active class for styling
                thumbnails.forEach(thumb => thumb.classList.remove('active'));
                thumbnail.classList.add('active');
            });
        });
    }

    // --- Quantity Selector Functionality ---
    const quantityInput = document.getElementById('quantity');
    const quantityMinusBtn = document.querySelector('.quantity-minus');
    const quantityPlusBtn = document.querySelector('.quantity-plus');

    if (quantityInput && quantityMinusBtn && quantityPlusBtn) {
        quantityMinusBtn.addEventListener('click', () => {
            let currentValue = parseInt(quantityInput.value);
            if (currentValue > 1) { // Assuming minimum quantity is 1
                quantityInput.value = currentValue - 1;
            }
        });

        quantityPlusBtn.addEventListener('click', () => {
            let currentValue = parseInt(quantityInput.value);
            quantityInput.value = currentValue + 1;
        });

        // Prevent non-numeric input for quantity
        quantityInput.addEventListener('change', () => {
            let value = parseInt(quantityInput.value);
            if (isNaN(value) || value < 1) {
                quantityInput.value = 1;
            }
        });
    }

    // --- Product Tabs Functionality ---
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');

    if (tabButtons.length > 0 && tabPanes.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.dataset.tab;

                // Remove 'active' from all buttons and panes
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabPanes.forEach(pane => pane.classList.remove('active'));

                // Add 'active' to the clicked button and its corresponding pane
                button.classList.add('active');
                document.getElementById(targetTab).classList.add('active');
            });
        });
    }

    // --- Review Star Rating Input ---
    const starRatingInput = document.querySelector('.star-rating-input');
    const hiddenRatingInput = document.getElementById('review-rating');

    if (starRatingInput && hiddenRatingInput) {
        const stars = starRatingInput.querySelectorAll('i');
        let currentRating = 0;

        // Function to update star display
        function updateStarDisplay(rating) {
            stars.forEach((star, index) => {
                if (index < rating) {
                    star.classList.remove('far');
                    star.classList.add('fas');
                } else {
                    star.classList.remove('fas');
                    star.classList.add('far');
                }
            });
        }

        stars.forEach(star => {
            star.addEventListener('mouseover', (e) => {
                const value = parseInt(e.target.dataset.value);
                updateStarDisplay(value);
            });

            star.addEventListener('mouseout', () => {
                updateStarDisplay(currentRating); // Revert to current selected rating
            });

            star.addEventListener('click', (e) => {
                const value = parseInt(e.target.dataset.value);
                currentRating = value; // Set current selected rating
                hiddenRatingInput.value = value; // Update hidden input
                updateStarDisplay(currentRating);
                alert(`You rated this product: ${currentRating} stars!`); // Frontend feedback
            });
        });

        // Initialize display based on hidden input value
        if (hiddenRatingInput.value > 0) {
            currentRating = parseInt(hiddenRatingInput.value);
            updateStarDisplay(currentRating);
        }
    }


    // --- "Add to Cart" and "Wishlist" Functionality (Client-side only for now) ---
    // These listeners are duplicated from home.js but need to be present here too
    // for buttons on the product page.
    const cartCountSpan = document.querySelector('.cart-count');
    const wishlistCountSpan = document.querySelector('.wishlist-count');

    let cartItemCount = parseInt(localStorage.getItem('cartCount') || '0');
    let wishlistItemCount = parseInt(localStorage.getItem('wishlistCount') || '0');
    if (cartCountSpan) cartCountSpan.textContent = `(${cartItemCount})`;
    if (wishlistCountSpan) wishlistCountSpan.textContent = `(${wishlistItemCount})`;

    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = e.currentTarget.dataset.productId;
            alert(`"${productId}" added to cart! (This is a frontend placeholder)`);
            cartItemCount++;
            if (cartCountSpan) cartCountSpan.textContent = `(${cartItemCount})`;
            localStorage.setItem('cartCount', cartItemCount);
        });
    });

    document.querySelectorAll('.wishlist').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = e.currentTarget.dataset.productId;
            alert(`"${productId}" added to wishlist! (This is a frontend placeholder)`);
            wishlistItemCount++;
            if (wishlistCountSpan) wishlistCountSpan.textContent = `(${wishlistItemCount})`;
            localStorage.setItem('wishlistCount', wishlistItemCount);
        });
    });

    // --- Review Form Submission (Client-side only for now) ---
    const reviewForm = document.querySelector('.add-review form');
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const rating = document.getElementById('review-rating').value;
            const comment = document.getElementById('review-comment').value;

            if (rating === '0' || !comment.trim()) {
                alert('Please provide a rating and a comment for your review.');
                return;
            }
            alert(`Review submitted! Rating: ${rating} stars, Comment: "${comment}". (Frontend Placeholder)`);
            // Clear form
            document.getElementById('review-rating').value = '0';
            document.getElementById('review-comment').value = '';
            updateStarDisplay(0); // Reset stars
            // In a real app, this would send an API request to your backend
        });
    }

});