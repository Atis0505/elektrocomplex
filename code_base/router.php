<?php
if (getenv('ELEKTRO_PREVIEW_READONLY') === '1' && ($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    http_response_code(403);
    header('Content-Type: text/plain; charset=utf-8');
    exit('Az előnézeti oldal csak megtekintésre használható.');
}
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$file = __DIR__ . $path;
if ($path !== '/' && is_file($file) && !str_contains($path, '..')) return false;
require __DIR__ . '/index.php';