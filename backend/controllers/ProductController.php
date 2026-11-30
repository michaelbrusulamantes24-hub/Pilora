<?php
declare(strict_types=1);

require_once dirname(__DIR__) . '/models/Product.php';

final class ProductController
{
    public function __construct(private PDO $db) {}

    public function index(): array
    {
        return (new Product($this->db))->all();
    }
}
