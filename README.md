# PILORA botanical skincare storefront

A dependency-free storefront frontend with a PHP/PDO catalog API scaffold and a MySQL schema. The current working checkout experience is a browser-side demo: cart and theme preferences use local storage, while payments and order creation are not connected.

## Project layout

- `frontend/` — HTML storefront, supporting pages, CSS, JavaScript modules and image assets.
- `backend/` — PHP API, controllers, models, database configuration and request middleware.
- `database/` — MySQL schema and sample catalog rows.
- `uploads/products/` — reserved for a future validated product-image upload service. Uploads are not implemented.
- `.env.example` — names of server-side settings. Copy it to `.env` for local configuration; never publish `.env`.

The frontend is intended to be the web document root. Keep `backend/`, `database/`, `.env` and `uploads/` outside the public document root in a deployed server configuration. Configure the web server to route `/api/` to `backend/api/` (or set the API URL in `frontend/js/config.js`). Do not expose the project root as a public web root.

## Run the frontend

Open `frontend/index.html` in a modern browser. For JavaScript modules and same-origin API requests, run the included Node preview server from the project root:

```sh
node serve-local.js
```

Then visit `http://localhost:8000/`. To preview on a phone, connect both devices to the same Wi-Fi and open the `On your phone` address printed by the server. If Windows asks, allow Node on your private network. The storefront loads its local sample catalog if the API cannot be reached.

## Configure the catalog API

The implemented API endpoint is `GET backend/api/products.php`. It reads active products using PDO prepared statements and returns JSON. `orders.php` and `users.php` currently return HTTP 501 so the storefront cannot imply those operations are live. Database connection errors are logged server-side and returned as a generic JSON error. The API requires PHP 8.1+ with `pdo_mysql` and MySQL 8+.

1. Copy `.env.example` to `.env` and set the local database user and password. `.env` is ignored by Git.
2. Import `database/schema.sql`, then `database/sample-data.sql`.
3. Point `frontend/js/config.js` at the deployed API base URL (keep the trailing slash). For PHP served from the project root, use `../backend/api/` while viewing `/frontend/`.
4. For a different origin, set `CORS_ORIGIN` to that exact frontend origin. The middleware does not allow wildcard origins.

Product reads are wired to the frontend. Customer registration, order submission, payment processing, authenticated accounts, and image uploads are not implemented; the related database tables are preparation only. Do not accept real orders until those flows, authorization, CSRF/rate limits, payment verification, and deployment security are implemented and tested.

## Add your product images

Replace the supplied SVG placeholders in `frontend/assets/images/products/` or add your image alongside them. Use lowercase, descriptive names such as `dewdrop-gel-cleanser.webp`. Update the centralized `PRODUCT_IMAGES` mapping and sample product entry in `frontend/js/products.js`, or update the product's `image_path` in the database. Database image paths are relative to `frontend/index.html`, for example `assets/images/products/skincare/dewdrop-gel-cleanser.webp`.

Use the matching folders for skincare, makeup, haircare and bodycare. Brand logos, banners, category images, promotions and testimonial images have their own folders under `frontend/assets/images/`. Prefer optimized WebP/AVIF images with consistent crop ratios and descriptive alt text. Do not put database credentials or private keys in frontend files.

## Frontend behavior

- `frontend/js/main.js` connects catalog cards, quick view, promotional/review carousels and newsletter validation.
- `frontend/js/products.js`, `cart.js`, `navigation.js`, `search.js`, `theme.js`, `animations.js` separate catalog data and interface behavior.
- `frontend/pages/` contains lightweight shop, product details, about, contact, cart and checkout pages. The full product browsing and quick-view flow lives on the home page.
- Theme and cart choices are saved in browser local storage.

The contact form validates in the browser and shows guidance; it does not send email. Checkout displays the persisted bag, validates delivery details, confirms a demo order and clears the bag, but it does not collect payment or submit an order to a backend.
