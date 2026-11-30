<?php
declare(strict_types=1);

final class OrderController
{
    public function __construct(private PDO $db) {}

    public function create(): never
    {
        throw new LogicException('Order submission is not implemented.');
    }
}
