USE pilora;

INSERT INTO categories (slug, name) VALUES
('skincare', 'Skincare'), ('makeup', 'Makeup'), ('haircare', 'Hair Care'), ('bodycare', 'Body Care')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Product image paths are relative to frontend/index.html.
INSERT INTO products (category_id, category_label, slug, name, description, image_path, price, rating, review_count, tag, sort_order)
SELECT c.id, 'Body care', 'dewdrop-gel-cleanser', 'Pili Hand Cream — Jar', 'PILI-based hand cream in a keepsake jar, shown with botanical styling.', 'assets/images/pilora/addition1.png', 199.00, 4.9, 128, 'BEST LOVED', 1
FROM categories c WHERE c.slug = 'skincare'
ON DUPLICATE KEY UPDATE name = VALUES(name), image_path = VALUES(image_path), price = VALUES(price);

INSERT INTO products (category_id, category_label, slug, name, description, image_path, price, rating, review_count, tag, sort_order)
SELECT c.id, 'Lip care', 'sunday-body-butter', 'Pili Lip Balm Gift Set', 'PILORA pili-based lip balm packaging with a matching hand cream jar.', 'assets/images/pilora/99796117-808a-40f9-be01-e3cd73a6d49d.jpg', 249.00, 4.8, 65, 'LIMITED BATCH', 2
FROM categories c WHERE c.slug = 'skincare'
ON DUPLICATE KEY UPDATE name = VALUES(name), image_path = VALUES(image_path), price = VALUES(price);
