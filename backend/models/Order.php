<?php
declare(strict_types=1);

final class Order
{
    public function __construct(private PDO $db) {}

    /** Order persistence is intentionally pending payment and checkout implementation. */
    public function database(): PDO
    {
        return $this->db;
    }
}
