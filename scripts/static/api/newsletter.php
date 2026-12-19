<?php
require __DIR__ . '/_common.php';

$d = input();
if (!empty($d['website'])) respond(400, ['ok' => false, 'message' => 'Subscription failed.']);
$email = clean((string)($d['email'] ?? ''), 254);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) respond(422, ['ok' => false, 'message' => 'Please enter a valid email address.']);
if (rate_limited('newsletter')) respond(429, ['ok' => false, 'message' => 'Too many attempts. Please try again later.']);

// Keep a list of subscribers in api/data/subscribers.csv (protected from public access by .htaccess).
$dir = __DIR__ . '/data';
if (!is_dir($dir)) @mkdir($dir, 0750, true);
$saved = @file_put_contents($dir . '/subscribers.csv', date('c') . ',' . $email . "\n", FILE_APPEND | LOCK_EX) !== false;
$mailed = send_mail(VROSK_TO, 'New newsletter subscriber', "$email subscribed to the Vrosk Energies newsletter on the website.");

if (!$saved && !$mailed) respond(502, ['ok' => false, 'message' => 'We couldn’t subscribe you just now. Please try again.']);
respond(200, ['ok' => true, 'message' => 'You’re subscribed. Thank you for joining us.']);
