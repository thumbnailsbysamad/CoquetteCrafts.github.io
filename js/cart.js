document.addEventListener('DOMContentLoaded', () => {
    // --- Global Cart/Wishlist Count Update (from main.js, but included for standalone testing) ---
    const globalCartCountSpan = document.querySelector('.cart-count');
    const globalWishlistCountSpan = document.querySelector('.wishlist-count');

    let globalCartItemCount = parseInt(localStorage.getItem('cartCount') || '0');
    let globalWishlistItemCount = parseInt(localStorage.getItem('wishlistCount') || '0');
    if (globalCartCountSpan) globalCartCountSpan.textContent = `(${globalCartItemCount})`;
    if (globalWishlistCountSpan) globalWishlistCountSpan.textContent = `(${globalWishlistItemCount})`;

    // --- DOM Elements ---
    const cartEmptyMessage = document.getElementById('cart-empty-message');
    const cartContentWrapper = document.getElementById('cart-content-wrapper');
    const cartReviewView = document.getElementById('cart-review-view');
    const checkoutFormsView = document.getElementById('checkout-forms-view');
    const cartItemsTableBody = document.getElementById('cart-items-table-body');
    const orderSummaryItemsList = document.getElementById('order-summary-items-list');
    const subtotalAmountSpan = document.getElementById('subtotal-amount');
    const shippingAmountSpan = document.getElementById('shipping-amount');
    const totalAmountSpan = document.getElementById('total-amount');

    // Updated button IDs
    const proceedToCheckoutBtnTop = document.getElementById('proceed-to-checkout-btn'); // For desktop cart view
    const proceedToCheckoutBtnBottom = document.getElementById('proceed-to-checkout-btn-bottom'); // For mobile below summary
    const backToCartBtn = document.getElementById('back-to-cart-btn');
    const completeOrderBtn = document.querySelector('.complete-order-btn');

    const contactForm = document.getElementById('contact-form');
    const shippingForm = document.getElementById('shipping-form');

    // --- Dummy Cart Data (replace with actual cart data from localStorage or backend) ---
    let cartItems = JSON.parse(localStorage.getItem('userCart') || '[]');
    // Example for initial load if localStorage is empty or counts don't match:
    if (cartItems.length === 0 && globalCartItemCount > 0) {
        cartItems = [
            { id: 'heart-candle-white', name: 'Heart Candle (White)', price: 349, quantity: 2, imageUrl: 'images/candles/heart-candle-white-main.jpg' },
            { id: 'delicate-bow-keychain', name: 'Delicate Bow Keychain', price: 249, quantity: 1, imageUrl: 'images/keychain-bow.jpg' },
        ];
        localStorage.setItem('userCart', JSON.stringify(cartItems));
        // Update global count to match dummy data
        globalCartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        if (globalCartCountSpan) globalCartCountSpan.textContent = `(${globalCartItemCount})`;
        localStorage.setItem('cartCount', globalCartItemCount);
    }


    const shippingCost = 50; // Example fixed shipping cost
    const taxRate = 0.05; // 5% tax example

    // --- Render Functions ---

    function saveCartToLocalStorage() {
        localStorage.setItem('userCart', JSON.stringify(cartItems));
        globalCartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        if (globalCartCountSpan) globalCartCountSpan.textContent = `(${globalCartItemCount})`;
        localStorage.setItem('cartCount', globalCartItemCount);
    }

    function renderCartContents() {
        if (cartItems.length === 0) {
            cartEmptyMessage.style.display = 'block';
            cartContentWrapper.style.display = 'none';
            // Hide bottom actions if cart is empty
            document.getElementById('cart-actions-bottom').style.display = 'none';
            return;
        }

        cartEmptyMessage.style.display = 'none';
        cartContentWrapper.style.display = 'grid'; // Ensure grid layout is active
        document.getElementById('cart-actions-bottom').style.display = 'flex'; // Show bottom actions

        let subtotal = 0;
        let tableHtml = '';
        let summaryHtml = '';

        cartItems.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            // For Cart Review Table
            tableHtml += `
                <tr data-product-id="${item.id}">
                    <td class="product-column" data-label="Product">
                        <img src="${item.imageUrl}" alt="${item.name}" class="product-image">
                        <span class="product-name">${item.name}</span>
                    </td>
                    <td data-label="Price">₹${item.price.toFixed(2)}</td>
                    <td data-label="Quantity">
                        <div class="quantity-controls">
                            <button class="quantity-minus" data-product-id="${item.id}">-</button>
                            <input type="number" value="${item.quantity}" min="1" data-product-id="${item.id}" aria-label="Quantity for ${item.name}">
                            <button class="quantity-plus" data-product-id="${item.id}">+</button>
                        </div>
                    </td>
                    <td data-label="Total">₹${itemTotal.toFixed(2)}</td>
                    <td data-label="Remove">
                        <button class="remove-item-btn" data-product-id="${item.id}" aria-label="Remove ${item.name} from cart">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </td>
                </tr>
            `;

            // For Order Summary Card
            summaryHtml += `
                <div class="order-summary-item">
                    <div class="item-image">
                        <img src="${item.imageUrl}" alt="${item.name}">
                        <span class="item-quantity">${item.quantity}</span>
                    </div>
                    <div class="item-details">
                        <p class="item-name">${item.name}</p>
                        <p class="item-price">₹${item.price.toFixed(2)} x ${item.quantity} = ₹${itemTotal.toFixed(2)}</p>
                    </div>
                </div>
            `;
        });

        const taxAmount = subtotal * taxRate;
        const total = subtotal + shippingCost + taxAmount;

        cartItemsTableBody.innerHTML = tableHtml;
        orderSummaryItemsList.innerHTML = summaryHtml;
        subtotalAmountSpan.textContent = `₹${subtotal.toFixed(2)}`;
        shippingAmountSpan.textContent = `₹${shippingCost.toFixed(2)}`;
        totalAmountSpan.textContent = `₹${total.toFixed(2)}`;
        document.querySelector('.tax-info').textContent = `Including ₹${taxAmount.toFixed(2)} in taxes (estimated)`;

        attachCartEventListeners();
    }

    function attachCartEventListeners() {
        // Quantity controls
        document.querySelectorAll('.quantity-minus').forEach(button => {
            button.onclick = (e) => updateQuantity(e.currentTarget.dataset.productId, -1);
        });
        document.querySelectorAll('.quantity-plus').forEach(button => {
            button.onclick = (e) => updateQuantity(e.currentTarget.dataset.productId, 1);
        });
        document.querySelectorAll('.quantity-controls input').forEach(input => {
            input.onchange = (e) => updateQuantity(e.currentTarget.dataset.productId, parseInt(e.currentTarget.value), true);
        });

        // Remove item buttons
        document.querySelectorAll('.remove-item-btn').forEach(button => {
            button.onclick = (e) => removeItem(e.currentTarget.dataset.productId);
        });
    }

    // --- Cart Actions ---
    function updateQuantity(productId, change, setValue = false) {
        const itemIndex = cartItems.findIndex(item => item.id === productId);
        if (itemIndex > -1) {
            if (setValue) {
                let newQty = Math.max(1, parseInt(change)); // Ensure min 1
                cartItems[itemIndex].quantity = isNaN(newQty) ? 1 : newQty;
            } else {
                cartItems[itemIndex].quantity += change;
                if (cartItems[itemIndex].quantity < 1) {
                    cartItems[itemIndex].quantity = 1; // Prevent going below 1
                }
            }
            saveCartToLocalStorage();
            renderCartContents();
        }
    }

    function removeItem(productId) {
        if (confirm('Are you sure you want to remove this item from your cart?')) {
            cartItems = cartItems.filter(item => item.id !== productId);
            saveCartToLocalStorage();
            renderCartContents();
        }
    }

    // --- View Toggling ---
    function showCartView() {
        cartReviewView.classList.add('active');
        checkoutFormsView.classList.remove('active');
        // Update breadcrumb
        const breadcrumbActive = document.querySelector('.breadcrumb-item.active');
        if (breadcrumbActive) breadcrumbActive.textContent = 'Your Cart';
    }

    function showCheckoutFormsView() {
        // Basic validation check if cart is empty before proceeding
        if (cartItems.length === 0) {
            alert('Your cart is empty! Please add items before proceeding to checkout.');
            return;
        }

        cartReviewView.classList.remove('active');
        checkoutFormsView.classList.add('active');
        // Update breadcrumb
        const breadcrumbActive = document.querySelector('.breadcrumb-item.active');
        if (breadcrumbActive) breadcrumbActive.textContent = 'Checkout';
    }

    // --- Event Listeners for Page Flow ---
    if (proceedToCheckoutBtnTop) {
        proceedToCheckoutBtnTop.addEventListener('click', showCheckoutFormsView);
    }
    if (proceedToCheckoutBtnBottom) { // Attach listener to the new button
        proceedToCheckoutBtnBottom.addEventListener('click', showCheckoutFormsView);
    }
    if (backToCartBtn) {
        backToCartBtn.addEventListener('click', showCartView);
    }

    // --- Final Order Submission (Frontend Placeholder) ---
    if (completeOrderBtn) {
        completeOrderBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default form submission
            if (contactForm.checkValidity() && shippingForm.checkValidity()) {
                alert(`Order will be placed for Total: ${totalAmountSpan.textContent}! (Frontend Placeholder - PhonePe integration next)`);
                // In a real app, this would trigger PhonePe payment initiation via backend
                // window.location.href = 'order-confirmation.html';
                // For now, let's clear the cart after "completion"
                cartItems = [];
                saveCartToLocalStorage();
                renderCartContents();
                showCartView(); // Go back to cart view, now empty
            } else {
                alert('Please fill in all required contact and shipping details.');
                contactForm.reportValidity();
                shippingForm.reportValidity();
            }
        });
    }

    // --- Initial Render ---
    renderCartContents();
});