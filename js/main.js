/**
 * Global interactions for Fashion Hub Mobile
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initCurrency();
    initQuantitySelectors();
});

/**
 * Theme Toggler Logic using Bootstrap 5.3 data-bs-theme
 */
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    // Check for saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-bs-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        document.documentElement.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

/**
 * Currency Conversion Logic
 */
function initCurrency() {
    const currencyToggles = document.querySelectorAll('[name="currency-toggle"]');

    // Default or saved currency
    const savedCurrency = localStorage.getItem('currency') || 'NGN';

    // Set initial state for all toggles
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

    // Update currency display labels if any
    const labels = document.querySelectorAll('.currency-label');
    labels.forEach(label => {
        label.textContent = currency;
    });
}

/**
 * Quantity Selectors for Cart
 */
function initQuantitySelectors() {
    const selectors = document.querySelectorAll('.quantity-selector');
    selectors.forEach(selector => {
        const minusBtn = selector.querySelector('button:first-child');
        const plusBtn = selector.querySelector('button:last-child');
        const display = selector.querySelector('span');

        if (minusBtn && plusBtn && display) {
            minusBtn.addEventListener('click', () => {
                let val = parseInt(display.textContent);
                if (val > 1) {
                    display.textContent = val - 1;
                    updateCartTotal();
                }
            });

            plusBtn.addEventListener('click', () => {
                let val = parseInt(display.textContent);
                display.textContent = val + 1;
                updateCartTotal();
            });
        }
    });
}

function updateCartTotal() {
    // Basic mock for updating total based on quantities
    // In a real app, this would recalculate based on product prices
    console.log('Cart total updated');
}
