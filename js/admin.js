document.addEventListener('DOMContentLoaded', () => {
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const adminViews = document.querySelectorAll('.admin-view');
    const currentPageTitle = document.getElementById('current-page-title');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const adminSidebar = document.querySelector('.admin-sidebar');
    const logoutLink = document.querySelector('.logout-link');

    // --- Notification / Toast Element ---
    const notificationContainer = document.createElement('div');
    notificationContainer.classList.add('admin-notification');
    document.body.appendChild(notificationContainer);

    function showNotification(message, type = 'info') {
        // type can be 'info', 'success', 'error'
        let icon = '';
        let bgColor = '';
        let textColor = 'white'; // Default text color for notifications

        switch (type) {
            case 'success':
                icon = '<i class="fas fa-check-circle"></i>';
                bgColor = '#4CAF50'; // Green
                break;
            case 'error':
                icon = '<i class="fas fa-exclamation-circle"></i>';
                bgColor = '#F44336'; // Red
                break;
            default:
                icon = '<i class="fas fa-info-circle"></i>';
                bgColor = 'var(--color-accent-rose)'; // Default to accent rose
        }

        notificationContainer.innerHTML = `${icon} ${message}`;
        notificationContainer.style.backgroundColor = bgColor;
        notificationContainer.style.color = textColor; // Set text color
        notificationContainer.classList.add('show');

        setTimeout(() => {
            notificationContainer.classList.remove('show');
        }, 3000); // Hide after 3 seconds
    }


    // --- Sidebar Toggle for Mobile ---
    if (sidebarToggle && adminSidebar) {
        sidebarToggle.addEventListener('click', () => {
            adminSidebar.classList.toggle('active'); // Use 'active' class for mobile sidebar visibility
            const icon = sidebarToggle.querySelector('i');
            if (adminSidebar.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close sidebar if clicking outside when open on mobile
        window.addEventListener('click', (e) => {
            if (window.innerWidth < 768 && adminSidebar.classList.contains('active') &&
                !adminSidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                adminSidebar.classList.remove('active');
                sidebarToggle.querySelector('i').classList.remove('fa-times');
                sidebarToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    }

    // --- View Switching Logic ---
    function showAdminView(viewId) {
        adminViews.forEach(view => {
            view.classList.remove('active');
        });
        const activeView = document.getElementById(viewId);
        if (activeView) {
            activeView.classList.add('active');
            currentPageTitle.textContent = activeView.querySelector('h2') ? activeView.querySelector('h2').textContent : viewId.charAt(0).toUpperCase() + viewId.slice(1);

            // Re-render data for the newly active view
            if (viewId === 'dashboard') renderDashboard();
            else if (viewId === 'orders') renderOrders(document.getElementById('order-status-filter').value, document.getElementById('order-search-input').value);
            else if (viewId === 'products') renderProducts();
            else if (viewId === 'customers') renderCustomers();
        }

        sidebarLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.view === viewId) {
                link.classList.add('active');
            }
        });

        // If on mobile, collapse sidebar after selection
        if (window.innerWidth < 768 && adminSidebar && adminSidebar.classList.contains('active')) {
             adminSidebar.classList.remove('active');
             sidebarToggle.querySelector('i').classList.remove('fa-times');
             sidebarToggle.querySelector('i').classList.add('fa-bars');
        }
    }

    // Event listeners for sidebar navigation
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const viewId = link.dataset.view;
            showAdminView(viewId);
        });
    });

    document.querySelectorAll('.view-all-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const viewId = e.target.dataset.view;
            showAdminView(viewId);
        });
    });


    // --- MODAL Logic (for Product and Order Details) ---
    const productModal = document.getElementById('product-modal');
    const orderDetailsModal = document.getElementById('order-details-modal');

    function openModal(modalElement) {
        modalElement.classList.add('active');
    }
    function closeModal(modalElement) {
        modalElement.classList.remove('active');
    }

    document.querySelectorAll('.modal .close-button').forEach(button => {
        button.addEventListener('click', (e) => {
            closeModal(e.target.closest('.modal'));
        });
    });
    window.addEventListener('click', (e) => {
        if (e.target === productModal) closeModal(productModal);
        if (e.target === orderDetailsModal) closeModal(orderDetailsModal);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (productModal && productModal.classList.contains('active')) closeModal(productModal);
            if (orderDetailsModal && orderDetailsModal.classList.contains('active')) closeModal(orderDetailsModal);
        }
    });

    // --- Dynamic Data (Frontend Placeholders) ---

    // Dummy Data
    let dummyOrders = [
        { id: '001', customer: 'Anika Sharma', amount: 599, status: 'new', date: '2025-09-02', items: [{name: 'Rose in Jar Candle', qty: 1, price: 599}] },
        { id: '002', customer: 'Rahul Verma', amount: 849, status: 'accepted', date: '2025-09-01', items: [{name: 'Peony Candle', qty: 1, price: 499}, {name: 'Heart Candle (Red)', qty: 1, price: 350}] },
        { id: '003', customer: 'Priya Singh', amount: 429, status: 'packed', date: '2025-08-30', items: [{name: 'Teddy Bear Candle', qty: 1, price: 429}] },
        { id: '004', customer: 'Karan Mehta', amount: 750, status: 'dispatched', date: '2025-08-28', items: [{name: 'Cupcake Candle', qty: 2, price: 375}] },
        { id: '005', customer: 'Deepa Patel', amount: 349, status: 'delivered', date: '2025-08-25', items: [{name: 'Heart Candle (White)', qty: 1, price: 349}] },
        { id: '006', customer: 'Vijay Kumar', amount: 1200, status: 'cancelled', date: '2025-08-20', items: [{name: 'Soulmates Candle', qty: 1, price: 700}, {name: 'Star Tealight (Blue)', qty: 5, price: 100}] },
        { id: '007', customer: 'Nisha Reddy', amount: 499, status: 'new', date: '2025-09-03', items: [{name: 'Peony Candle', qty: 1, price: 499}] },
    ];

    let dummyProducts = [
        { id: 'C001', imageUrl: 'images/candles/rose-in-jar-candle-thumb1.jpg', name: 'Rose in Jar Candle', category: 'Candles', price: 599, stock: 50 },
        { id: 'C002', imageUrl: 'images/candles/heart-candle-white-main.jpg', name: 'Heart Candle (White)', category: 'Candles', price: 349, stock: 120 },
        { id: 'C003', imageUrl: 'images/candles/peony-candle-cream-main.jpg', name: 'Peony Candle', category: 'Candles', price: 499, stock: 80 },
        { id: 'C004', imageUrl: 'images/candles/teddy-bear-candle-pink-main.jpg', name: 'Teddy Bear Candle', category: 'Candles', price: 429, stock: 65 },
        { id: 'C005', imageUrl: 'images/candles/soulmates-candle-main.jpg', name: 'Soulmates Candle', category: 'Candles', price: 700, stock: 30 },
        { id: 'C006', imageUrl: 'images/candles/cupcake-candle-main.jpg', name: 'Cupcake Candle', category: 'Candles', price: 375, stock: 90 },
        { id: 'C007', imageUrl: 'images/candles/star-tealight-blue-main.jpg', name: 'Star Tealight (Blue)', category: 'Candles', price: 100, stock: 200 },
        { id: 'C008', imageUrl: 'images/candles/heart-tealight-main.jpg', name: 'Heart Tealight (Pink)', category: 'Candles', price: 80, stock: 150 },
        { id: 'C009', imageUrl: 'images/candles/flower-tealight-main.jpg', name: 'Flower Tealight (Yellow)', category: 'Candles', price: 90, stock: 180 },
        { id: 'C010', imageUrl: 'images/candles/christmas-tree-main.jpg', name: 'Christmas Tree Candle', category: 'Candles', price: 650, stock: 40 },
        { id: 'K001', imageUrl: 'images/keychain-bow.jpg', name: 'Delicate Bow Keychain', category: 'Keychains', price: 249, stock: 100 },
        { id: 'K002', imageUrl: 'images/keychain-flower.jpg', name: 'Flower Charm Keychain', category: 'Keychains', price: 279, stock: 75 },
    ];

    let dummyCustomers = [
        { id: 'U001', name: 'Anika Sharma', email: 'anika@example.com', orders: 5, joined: '2024-01-15' },
        { id: 'U002', name: 'Rahul Verma', email: 'rahul@example.com', orders: 3, joined: '2024-02-20' },
        { id: 'U003', name: 'Priya Singh', email: 'priya@example.com', orders: 2, joined: '2024-03-10' },
        { id: 'U004', name: 'Nisha Reddy', email: 'nisha@example.com', orders: 1, joined: '2025-09-01' },
    ];


    // --- Render Functions ---

    function renderDashboard() {
        document.getElementById('total-orders-stat').textContent = dummyOrders.length;
        document.getElementById('new-orders-stat').textContent = dummyOrders.filter(o => o.status === 'new').length;
        document.getElementById('total-products-stat').textContent = dummyProducts.length;
        document.getElementById('total-customers-stat').textContent = dummyCustomers.length;

        const recentOrdersBody = document.getElementById('dashboard-recent-orders-body');
        const recentOrders = dummyOrders.filter(o => o.status === 'new').slice(0, 3);
        recentOrdersBody.innerHTML = recentOrders.map(order => `
            <tr>
                <td data-label="Order ID">#${order.id}</td>
                <td data-label="Customer">${order.customer}</td>
                <td data-label="Amount">₹${order.amount}</td>
                <td data-label="Status"><span class="status-badge status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></td>
                <td data-label="Date">${order.date}</td>
            </tr>
        `).join('');
    }

    function renderOrders(filterStatus = 'all', searchTerm = '') {
        const ordersTableBody = document.getElementById('orders-table-body');
        let filteredOrders = dummyOrders;

        if (filterStatus !== 'all') {
            filteredOrders = filteredOrders.filter(order => order.status === filterStatus);
        }
        if (searchTerm) {
            const lowerCaseSearchTerm = searchTerm.toLowerCase();
            filteredOrders = filteredOrders.filter(order =>
                order.id.toLowerCase().includes(lowerCaseSearchTerm) ||
                order.customer.toLowerCase().includes(lowerCaseSearchTerm)
            );
        }

        ordersTableBody.innerHTML = filteredOrders.map(order => `
            <tr>
                <td data-label="Order ID">#${order.id}</td>
                <td data-label="Customer">${order.customer}</td>
                <td data-label="Date">${order.date}</td>
                <td data-label="Total">₹${order.amount}</td>
                <td data-label="Status"><span class="status-badge status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></td>
                <td data-label="Actions" class="order-actions">
                    <button class="btn btn-sm btn-info view-order-btn" data-order-id="${order.id}"><i class="fas fa-eye"></i> View</button>
                    ${order.status === 'new' ? `<button class="btn btn-sm btn-success accept-order-btn" data-order-id="${order.id}"><i class="fas fa-check"></i> Accept</button>` : ''}
                    ${order.status === 'accepted' ? `<button class="btn btn-sm btn-warning pack-order-btn" data-order-id="${order.id}"><i class="fas fa-box"></i> Pack</button>` : ''}
                    ${order.status === 'packed' ? `<button class="btn btn-sm btn-primary dispatch-order-btn" data-order-id="${order.id}"><i class="fas fa-truck"></i> Dispatch</button>` : ''}
                    ${order.status === 'dispatched' ? `<button class="btn btn-sm btn-secondary" disabled><i class="fas fa-truck-loading"></i> Delivered</button>` : ''}
                    ${order.status === 'delivered' ? `<button class="btn btn-sm btn-secondary" disabled><i class="fas fa-box-open"></i> Complete</button>` : ''}
                    ${order.status !== 'cancelled' && order.status !== 'delivered' ? `<button class="btn btn-sm btn-danger cancel-order-btn" data-order-id="${order.id}"><i class="fas fa-times"></i> Cancel</button>` : ''}
                </td>
            </tr>
        `).join('');

        attachOrderActionListeners();
    }

    function renderProducts() {
        const productsTableBody = document.getElementById('products-table-body');
        productsTableBody.innerHTML = dummyProducts.map(product => `
            <tr>
                <td data-label="ID">#${product.id}</td>
                <td data-label="Image"><img src="${product.imageUrl}" alt="${product.name}" class="product-thumb"></td>
                <td data-label="Name">${product.name}</td>
                <td data-label="Category">${product.category}</td>
                <td data-label="Price">₹${product.price}</td>
                <td data-label="Stock">${product.stock}</td>
                <td data-label="Actions">
                    <button class="btn btn-sm btn-info edit-product-btn" data-product-id="${product.id}"><i class="fas fa-edit"></i> Edit</button>
                    <button class="btn btn-sm btn-danger delete-product-btn" data-product-id="${product.id}"><i class="fas fa-trash"></i> Delete</button>
                </td>
            </tr>
        `).join('');

        attachProductActionListeners();
    }

    function renderCustomers() {
        const customersTableBody = document.getElementById('customers-table-body');
        customersTableBody.innerHTML = dummyCustomers.map(customer => `
            <tr>
                <td data-label="ID">#${customer.id}</td>
                <td data-label="Name">${customer.name}</td>
                <td data-label="Email">${customer.email}</td>
                <td data-label="Orders">${customer.orders}</td>
                <td data-label="Joined">${customer.joined}</td>
                <td data-label="Actions">
                    <button class="btn btn-sm btn-info view-customer-btn" data-customer-id="${customer.id}"><i class="fas fa-eye"></i> View</button>
                </td>
            </tr>
        `).join('');

        attachCustomerActionListeners();
    }

    // --- Attach Action Listeners ---
    function attachOrderActionListeners() {
        document.querySelectorAll('.view-order-btn').forEach(button => {
            button.onclick = (e) => viewOrderDetails(e.currentTarget.dataset.orderId);
        });
        document.querySelectorAll('.accept-order-btn').forEach(button => {
            button.onclick = (e) => updateOrderStatus(e.currentTarget.dataset.orderId, 'accepted');
        });
        document.querySelectorAll('.pack-order-btn').forEach(button => {
            button.onclick = (e) => updateOrderStatus(e.currentTarget.dataset.orderId, 'packed');
        });
        document.querySelectorAll('.dispatch-order-btn').forEach(button => {
            button.onclick = (e) => updateOrderStatus(e.currentTarget.dataset.orderId, 'dispatched');
        });
        document.querySelectorAll('.cancel-order-btn').forEach(button => {
            button.onclick = (e) => updateOrderStatus(e.currentTarget.dataset.orderId, 'cancelled');
        });
    }

    function attachProductActionListeners() {
        document.querySelectorAll('.edit-product-btn').forEach(button => {
            button.onclick = (e) => editProduct(e.currentTarget.dataset.productId);
        });
        document.querySelectorAll('.delete-product-btn').forEach(button => {
            button.onclick = (e) => deleteProduct(e.currentTarget.dataset.productId);
        });
        // Ensure add button listener is attached only once or on render
        const addProductBtn = document.querySelector('.add-product-btn');
        if (addProductBtn && !addProductBtn.hasAttribute('data-listener-attached')) {
            addProductBtn.onclick = addProduct;
            addProductBtn.setAttribute('data-listener-attached', 'true');
        }
    }

    function attachCustomerActionListeners() {
        document.querySelectorAll('.view-customer-btn').forEach(button => {
            button.onclick = (e) => viewCustomerDetails(e.currentTarget.dataset.customerId);
        });
    }


    // --- Action Handlers ---

    // Order Actions
    function viewOrderDetails(orderId) {
        const order = dummyOrders.find(o => o.id === orderId);
        if (order) {
            document.getElementById('order-detail-id').textContent = `#${order.id}`;
            const detailContent = document.getElementById('order-detail-content');
            detailContent.innerHTML = `
                <p><strong>Customer:</strong> ${order.customer}</p>
                <p><strong>Date:</strong> ${order.date}</p>
                <p><strong>Status:</strong> <span class="status-badge status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></p>
                <p><strong>Total:</strong> ₹${order.amount}</p>
                <div class="order-items-list">
                    <h4>Items:</h4>
                    ${order.items.map(item => `<div class="order-item">${item.name} (x${item.qty}) - ₹${item.price * item.qty}</div>`).join('')}
                </div>
            `;
            openModal(orderDetailsModal);
        } else {
            showNotification('Order not found!', 'error');
        }
    }

    function updateOrderStatus(orderId, newStatus) {
        const orderIndex = dummyOrders.findIndex(o => o.id === orderId);
        if (orderIndex > -1) {
            if (confirm(`Change status of Order #${orderId} to ${newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}?`)) {
                dummyOrders[orderIndex].status = newStatus;
                renderOrders(document.getElementById('order-status-filter').value, document.getElementById('order-search-input').value);
                renderDashboard();
                showNotification(`Order #${orderId} status updated to ${newStatus}!`, 'success');
            }
        } else {
            showNotification('Order not found!', 'error');
        }
    }

    // Product Actions
    function addProduct() {
        document.getElementById('modal-title').textContent = 'Add New Product';
        document.getElementById('product-id').value = '';
        document.getElementById('product-form').reset();
        openModal(productModal);
    }

    function editProduct(productId) {
        const product = dummyProducts.find(p => p.id === productId);
        if (product) {
            document.getElementById('modal-title').textContent = `Edit Product: #${product.id}`;
            document.getElementById('product-id').value = product.id;
            document.getElementById('product-name').value = product.name;
            document.getElementById('product-category').value = product.category;
            document.getElementById('product-price').value = product.price;
            document.getElementById('product-stock').value = product.stock;
            document.getElementById('product-image-url').value = product.imageUrl;
            // document.getElementById('product-description').value = product.description;

            openModal(productModal);
        } else {
            showNotification('Product not found!', 'error');
        }
    }

    function deleteProduct(productId) {
        if (confirm(`Are you sure you want to delete product #${productId}? This action cannot be undone.`)) {
            const productIndex = dummyProducts.findIndex(p => p.id === productId);
            if (productIndex > -1) {
                dummyProducts.splice(productIndex, 1);
                renderProducts();
                renderDashboard();
                showNotification(`Product #${productId} deleted successfully.`, 'success');
            } else {
                showNotification('Product not found!', 'error');
            }
        }
    }

    // Customer Actions
    function viewCustomerDetails(customerId) {
        const customer = dummyCustomers.find(c => c.id === customerId);
        if (customer) {
            showNotification(`Viewing details for Customer ID: ${customer.id}\nName: ${customer.name}\nEmail: ${customer.email}\nOrders: ${customer.orders}\nJoined: ${customer.joined}`, 'info');
        } else {
            showNotification('Customer not found!', 'error');
        }
    }

    // --- Form Submissions ---
    document.getElementById('product-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const productId = document.getElementById('product-id').value;
        const name = document.getElementById('product-name').value;
        const category = document.getElementById('product-category').value;
        const price = parseFloat(document.getElementById('product-price').value);
        const stock = parseInt(document.getElementById('product-stock').value);
        const imageUrl = document.getElementById('product-image-url').value;

        if (!name || !category || isNaN(price) || isNaN(stock) || !imageUrl) {
            showNotification('Please fill all required product fields.', 'error');
            return;
        }

        if (productId) {
            const productIndex = dummyProducts.findIndex(p => p.id === productId);
            if (productIndex > -1) {
                dummyProducts[productIndex] = { ...dummyProducts[productIndex], name, category, price, stock, imageUrl };
                showNotification(`Product #${productId} updated successfully!`, 'success');
            } else {
                showNotification('Error: Product not found for editing.', 'error');
            }
        } else {
            const newId = 'C' + (dummyProducts.length + 1).toString().padStart(3, '0'); // Generate a simple ID
            dummyProducts.push({ id: newId, name, category, price, stock, imageUrl });
            showNotification(`New product #${newId} added successfully!`, 'success');
        }
        renderProducts();
        renderDashboard();
        closeModal(productModal);
    });

    document.getElementById('order-status-filter').addEventListener('change', (e) => {
        renderOrders(e.target.value, document.getElementById('order-search-input').value);
    });
    document.getElementById('apply-order-filter-btn').addEventListener('click', () => {
        renderOrders(document.getElementById('order-status-filter').value, document.getElementById('order-search-input').value);
    });
    document.getElementById('order-search-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            renderOrders(document.getElementById('order-status-filter').value, document.getElementById('order-search-input').value);
        }
    });

    // Settings Form Submission
    document.querySelector('.settings-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Settings saved! (Frontend Placeholder)', 'success');
    });

    // Logout Link
    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Are you sure you want to log out?')) {
                showNotification('Logged out!', 'info');
                window.location.href = 'auth.html';
            }
        });
    }

    // --- Initial Render ---
    renderDashboard();
    renderOrders();
    renderProducts();
    renderCustomers();

    const initialView = window.location.hash ? window.location.hash.substring(1) : 'dashboard';
    showAdminView(initialView);
});