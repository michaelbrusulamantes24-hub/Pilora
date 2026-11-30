USE pilora;

INSERT INTO categories (slug, name) VALUES
('skincare', 'Skincare'), ('makeup', 'Makeup'), ('haircare', 'Hair Care'), ('bodycare', 'Body Care')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Product image paths are relative to frontend/index.html. Replace the SVG placeholders with your own files.
INSERT INTO products (category_id, category_label, slug, name, description, image_path, price, rating, review_count, tag, sort_order)
SELECT c.id, 'Cleansers', 'dewdrop-gel-cleanser', 'Dewdrop Gel Cleanser', 'A fresh, cushiony cleanse with aloe and green tea.', 'assets/images/pilora/0300474f-0cee-4887-992a-2380d78de8c8.jpg', 199.00, 4.9, 128, 'BEST LOVED', 1
FROM categories c WHERE c.slug = 'skincare'
ON DUPLICATE KEY UPDATE name = VALUES(name), image_path = VALUES(image_path), price = VALUES(price);

INSERT INTO products (category_id, category_label, slug, name, description, image_path, price, rating, review_count, tag, sort_order)
SELECT c.id, 'Body care', 'sunday-body-butter', 'Sunday Body Butter', 'A rich, velvety body cream with shea butter.', 'assets/images/pilora/34be2905-7abc-49dc-9635-a2af7a27e359.jpg', 249.00, 4.8, 65, 'LIMITED BATCH', 2
FROM categories c WHERE c.slug = 'bodycare'
ON DUPLICATE KEY UPDATE name = VALUES(name), image_path = VALUES(image_path), price = VALUES(price);
