document.addEventListener('DOMContentLoaded', () => {
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');
    const switchLinks = document.querySelectorAll('[data-switch-tab]');

    // Function to show a specific form and activate its tab
    function showForm(tabName) {
        authForms.forEach(form => {
            if (form.id === `${tabName}-form`) {
                form.classList.add('active');
            } else {
                form.classList.remove('active');
            }
        });

        authTabs.forEach(tab => {
            if (tab.dataset.tab === tabName) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
    }

    // Event listeners for tab buttons
    authTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            showForm(e.target.dataset.tab);
        });
    });

    // Event listeners for "Create account" / "Login here" links
    switchLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showForm(e.target.dataset.switchTab);
        });
    });

    // --- Form Submission Handlers (Frontend Placeholder) ---
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            alert(`Attempting to log in with Email: ${email}, Password: ${password}. (Frontend Placeholder)`);
            // In a real application, this would send an API request to your Node.js backend
            // Example: fetch('/api/login', { method: 'POST', body: JSON.stringify({ email, password }) })
            // .then(response => response.json()).then(data => console.log(data));
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;

            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }

            alert(`Attempting to register with Name: ${name}, Email: ${email}, Password: ${password}. (Frontend Placeholder)`);
            // In a real application, this would send an API request to your Node.js backend
            // Example: fetch('/api/register', { method: 'POST', body: JSON.stringify({ name, email, password }) })
            // .then(response => response.json()).then(data => console.log(data));
        });
    }

    // Initially show the login form
    showForm('login');
});