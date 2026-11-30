<?php
declare(strict_types=1);

function sendJson(array $payload, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function allowConfiguredOrigin(): void
{
    if (function_exists('loadProjectEnv')) {
        loadProjectEnv();
    }
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed = getenv('CORS_ORIGIN') ?: '';
    if ($origin !== '' && $allowed !== '' && hash_equals($allowed, $origin)) {
        header('Access-Control-Allow-Origin: ' . $allowed);
        header('Vary: Origin');
    }
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
}

function validateEmail(mixed $email): ?string
{
    if (!is_string($email) || strlen($email) > 254) {
        return null;
    }
    $email = trim($email);
    return filter_var($email, FILTER_VALIDATE_EMAIL) ? $email : null;
}
