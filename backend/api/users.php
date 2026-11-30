<?php
declare(strict_types=1);
require_once dirname(__DIR__) . '/middleware/security.php';
require_once dirname(__DIR__) . '/config/database.php';
allowConfiguredOrigin();
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') { http_response_code(204); exit; }
sendJson(['error' => 'Customer account endpoints are not available yet'], 501);
