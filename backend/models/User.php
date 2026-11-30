<?php
declare(strict_types=1);

final class User
{
    public function __construct(private PDO $db) {}

    /** Customer authentication and profile operations are not implemented yet. */
    public function database(): PDO
    {
        return $this->db;
    }
}
