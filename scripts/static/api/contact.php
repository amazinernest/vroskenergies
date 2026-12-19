<?php
require __DIR__ . '/_common.php';

$d = input();

// Spam protection: hidden honeypot field and a minimum time to fill in the form.
$startedAt = isset($d['startedAt']) ? (int) $d['startedAt'] : 0;
if (!empty($d['website']) || ($startedAt > 0 && (microtime(true) * 1000 - $startedAt) < 2500)) {
    respond(400, ['ok' => false, 'message' => 'Your message could not be sent. Please try again.']);
}
if (rate_limited('contact')) respond(429, ['ok' => false, 'message' => 'Too many attempts. Please wait a few minutes and try again.']);

$types = ['Petroleum product supply', 'Gas sales', 'Crude sales & brokerage', 'Storage, shipping & deliveries',
          'Risk management & derivatives', 'Partnership or investment', 'Media enquiry', 'Other'];

$name    = clean((string)($d['fullName'] ?? ''), 120);
$email   = clean((string)($d['email'] ?? ''), 254);
$phone   = clean((string)($d['phone'] ?? ''), 20);
$company = clean((string)($d['company'] ?? ''), 160);
$type    = clean((string)($d['enquiryType'] ?? ''), 80);
$message = mb_substr(trim((string)($d['message'] ?? '')), 0, 5000);
$consent = ($d['consent'] ?? false) === true;

$errors = [];
if (mb_strlen($name) < 2) $errors['fullName'] = 'Please enter your full name.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Please enter a valid email address.';
if ($phone !== '' && !preg_match('/^[+()\d\s.-]{7,20}$/', $phone)) $errors['phone'] = 'Please enter a valid phone number.';
if (!in_array($type, $types, true)) $errors['enquiryType'] = 'Please choose an enquiry type.';
if (mb_strlen($message) < 10) $errors['message'] = 'Please tell us a little more (at least 10 characters).';
if (!$consent) $errors['consent'] = 'Please confirm you agree to us using your details to respond.';
if ($errors) respond(422, ['ok' => false, 'errors' => $errors, 'message' => 'Please correct the highlighted fields.']);

$body = "New enquiry from the Vrosk Energies website\n\n"
      . "Name: $name\nEmail: $email\nPhone: " . ($phone ?: '-') . "\nCompany: " . ($company ?: '-') . "\nEnquiry type: $type\n\n"
      . "Message:\n$message\n";

if (!send_mail(VROSK_TO, "Website enquiry: $type - $name", $body, $email)) {
    respond(502, ['ok' => false, 'message' => 'Something went wrong sending your message. Please try again or email info@vroskenergies.com.']);
}
respond(200, ['ok' => true, 'message' => 'Thank you. Your message has been sent and our team will be in touch shortly.']);
