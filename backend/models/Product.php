<?php
declare(strict_types=1);

final class Product
{
    public function __construct(private PDO $db) {}

    /** @return list<array<string, mixed>> */
    public function all(): array
    {
        $statement = $this->db->prepare(
            'SELECT p.slug AS id, p.name, p.description AS `desc`, p.price, p.rating, p.review_count AS reviews, p.tag, p.image_path AS image, p.category_label AS category
             FROM products p INNER JOIN categories c ON c.id = p.category_id
             WHERE p.is_active = :active ORDER BY p.sort_order, p.id'
        );
        $statement->execute(['active' => 1]);
        return $statement->fetchAll();
    }
}
