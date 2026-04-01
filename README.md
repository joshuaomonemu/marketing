# CrossBorder E-commerce UI

A high-fidelity, interactive e-commerce frontend built with **Bootstrap 5**, custom CSS, and vanilla JavaScript. This project maps a modern Tailwind-based design to a structured Bootstrap implementation with unified theme support and cross-border functionalities.

## 🚀 Features

-   **Unified Theming:** A global theme toggler allows seamless switching between **Light** and **Dark** modes. User preference is persisted using `localStorage`.
-   **Multi-Currency Support:** Instant switching between **NGN (₦)** and **GBP (£)** across all product listings and checkout summaries.
-   **Interactive Search:** A responsive search dropdown in the header, prepared for API integration.
-   **Product Filtering:** Client-side filtering in the catalogue based on categories (Menswear, Womenswear).
-   **Responsive Flow:** 7 unified templates covering the entire user journey, from discovery to secure checkout and parcel tracking.

## 📂 Project Structure

-   `index.html`: Homepage with hero sections and category discovery.
-   `catalogue.html`: Product listing with sidebar filters.
-   `cart.html`: Shopping cart with quantity controls and order summary.
-   `checkout.html`: Unified checkout flow (Shipping & Payment steps).
-   `profile.html`: Responsive user dashboard with order tracking.
-   `auth.html`: Secure Sign In / Sign Up interface.
-   `tracking.html`: Detailed parcel status and live hub location.
-   `css/style.css`: Centralized brand variables and shared component styles.
-   `js/main.js`: Global logic for themes, currency, and search.

## 🛠 Tech Stack

-   **HTML5 & CSS3**
-   **Bootstrap 5.3:** For layout and responsive components.
-   **Vanilla JavaScript:** For state management and interactions.
-   **Google Fonts & Material Symbols:** For typography and iconography.

## 🔧 Setup & Usage

Simply open any `.html` file in a modern web browser.

### Development Notes
-   **CSS Variables:** Brand colors and theme-specific backgrounds are defined in `css/style.css`.
-   **API Integration:** The search logic in `js/main.js` is structured to easily swap mock results with your upcoming Golang API endpoint.
-   **Bootstrap Mapping:** The original Tailwind utility patterns have been adapted into semantic Bootstrap classes and custom CSS components to maintain design fidelity while improving maintainability.
