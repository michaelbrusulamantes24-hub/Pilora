<?php
declare(strict_types=1);

final class UserController
{
    public function __construct(private PDO $db) {}

    public function create(): never
    {
        throw new LogicException('Customer account creation is not implemented.');
    }
}
