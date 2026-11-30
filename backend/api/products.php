<?php
declare(strict_types=1);

require_once dirname(__DIR__) . '/config/database.php';
require_once dirname(__DIR__) . '/controllers/ProductController.php';
require_once dirname(__DIR__) . '/middleware/security.php';

allowConfiguredOrigin();
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    sendJson(['error' => 'Method not allowed'], 405);
}

try {
    $controller = new ProductController(database());
    sendJson(['data' => $controller->index()]);
} catch (Throwable $error) {
    error_log('[pilora products] ' . $error->getMessage());
    sendJson(['error' => 'Product catalog is temporarily unavailable'], 503);
}
