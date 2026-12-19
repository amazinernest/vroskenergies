<?php
// Shared helpers for the cPanel (static) version of the Vrosk Energies website.
// Email is sent with PHP mail() through your hosting account. Edit the two addresses below if needed.

const VROSK_TO   = 'info@vroskenergies.com';        // where enquiries are delivered
const VROSK_FROM = 'website@vroskenergies.com';     // must be an address on your own domain

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

function clean(string $v, int $max): string {
    $v = trim(str_replace(["\r", "\n"], ' ', $v));
    return mb_substr($v, 0, $max);
}

function input(): array {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(405, ['ok' => false, 'message' => 'Method not allowed.']);
    $data = json_decode(file_get_contents('php://input') ?: '', true);
    if (!is_array($data)) respond(400, ['ok' => false, 'message' => 'Invalid request.']);
    return $data;
}

// Simple per-IP rate limit stored in the system temp folder.
function rate_limited(string $key, int $limit = 5, int $window = 600): bool {
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $file = sys_get_temp_dir() . '/vrosk_' . md5($key . $ip);
    $now = time();
    $hits = array_filter(array_map('intval', @file($file) ?: []), fn($t) => $now - $t < $window);
    $hits[] = $now;
    @file_put_contents($file, implode("\n", $hits));
    return count($hits) > $limit;
}

function send_mail(string $to, string $subject, string $text, ?string $replyTo = null): bool {
    $headers  = "From: Vrosk Energies Website <" . VROSK_FROM . ">\r\n";
    if ($replyTo) $headers .= "Reply-To: $replyTo\r\n";
    $headers .= "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n";
    $encoded = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    return @mail($to, $encoded, $text, $headers, '-f' . VROSK_FROM);
}
