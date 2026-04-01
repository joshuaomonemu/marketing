/**
 * Global interactions for CrossBorder E-commerce
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initCurrency();
    initSearch();
});

/**
 * Theme Toggler Logic
 */
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    // Check for saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        document.documentElement.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle .material-symbols-outlined');
    if (icon) {
        icon.textContent = theme === 'light' ? 'dark_mode' : 'light_mode';
    }
}

/**
 * Currency Conversion Logic
 */
function initCurrency() {
    const currencyToggles = document.querySelectorAll('[name="currency-toggle"]');
    if (currencyToggles.length === 0) return;

    // Default or saved currency
    const savedCurrency = localStorage.getItem('currency') || 'NGN';

    // Set initial state
    currencyToggles.forEach(toggle => {
        if (toggle.value === savedCurrency) {
            toggle.checked = true;
        }

        toggle.addEventListener('change', (e) => {
            const currency = e.target.value;
            localStorage.setItem('currency', currency);
            updatePrices(currency);
        });
    });

    updatePrices(savedCurrency);
}

function updatePrices(currency) {
    const priceElements = document.querySelectorAll('[data-price-ngn]');
    priceElements.forEach(el => {
        const ngn = el.getAttribute('data-price-ngn');
        const gbp = el.getAttribute('data-price-gbp');

        if (currency === 'NGN') {
            el.textContent = `₦${parseFloat(ngn).toLocaleString()}`;
        } else {
            el.textContent = `£${parseFloat(gbp).toLocaleString()}`;
        }
    });
}

/**
 * Search Dropdown and API-ready logic
 */
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchDropdown = document.querySelector('.search-dropdown');

    if (!searchInput || !searchDropdown) return;

    searchInput.addEventListener('input', async (e) => {
        const query = e.target.value.trim();

        if (query.length < 2) {
            searchDropdown.classList.remove('show');
            return;
        }

        // Prepare for API integration
        // const response = await fetch(`/api/search?q=${query}`);
        // const data = await response.json();

        // Mock data for now
        const mockResults = [
            { name: 'Tailored Linen Blazer', price: '£145', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPAY2XzlPQwkSU6YWYf_o4vUnSSbS0ZZ1_cyqItsog-pKrTtwQ-IbsWaHQEl5i48TXvCN_GjWvSqJ110sJB7HTqvkFoUKv8c8RgOUyoC8c6904QDRg21RbHXfgYSYgB_8J_ASd9gdIYhjIWUbrlVCMJ_BuNPDEpmC8Bclqv60FzFDUwVWCQd264DXInIcp1uT0Hf7eKIFbo8TVsBCUli8PuKPkyQpoWxlTtX-o7lp-hUK2WtoEeJcMXN6uQSsh26yBkKLZWkNWbGo' },
            { name: 'Structured Cotton Maxi Dress', price: '£45', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3vu1sNIQSvhtfNFIUH7KSa7NUYTm92fFMzvLJyvFpGXWh_SSmV7ZJV6eRgFnIDMhS-RTgIvE5aNM5_xPTbGlBdqeLSA-INcs6QebvPUMlpAxzb2pHQHKXBxZpk6NGiWVIZlYPbGtV1JUvAMtu7JIXR-rm13dK5IXPu8-VsZdIf8fponb3FRqaAgxBcX2_LrGlZT8a2hkP9u5OOkrFPeZ28i_QqmGY7PHJUNTVeql5VZk4nq8pkHQ1Abq9EQgGx-E_oGPQDlHNMvU' }
        ].filter(item => item.name.toLowerCase().includes(query.toLowerCase()));

        renderSearchResults(mockResults);
    });

    // Close dropdown on click outside
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
            searchDropdown.classList.remove('show');
        }
    });
}

function renderSearchResults(results) {
    const searchDropdown = document.querySelector('.search-dropdown');
    if (results.length === 0) {
        searchDropdown.innerHTML = '<div class="p-3 text-muted small">No results found</div>';
    } else {
        searchDropdown.innerHTML = results.map(item => `
            <a href="catalogue.html" class="d-flex align-items-center gap-3 p-2 text-decoration-none text-reset hover-bg-light">
                <img src="${item.image}" alt="" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;">
                <div>
                    <div class="fw-bold small">${item.name}</div>
                    <div class="text-muted" style="font-size: 10px;">${item.price}</div>
                </div>
            </a>
        `).join('');
    }
    searchDropdown.classList.add('show');
}
