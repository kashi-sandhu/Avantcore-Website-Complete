<?php
/**
 * Contact form mailer — delivers submissions to info@avantcoretech.com
 * Works on Apache/cPanel hosting (PHP mail).
 */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['success' => false, 'message' => 'Method not allowed']);
  exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
  $data = $_POST;
}

function field($data, $key) {
  $value = isset($data[$key]) ? (string) $data[$key] : '';
  return trim(str_replace(["\r", "\n", "\0"], '', $value));
}

$name = field($data, 'name');
$email = field($data, 'email');
$phone = field($data, 'phone');
$service = field($data, 'service');
$message = isset($data['message']) ? trim((string) $data['message']) : '';
$honeypot = field($data, 'botcheck');

if ($honeypot !== '') {
  echo json_encode(['success' => true, 'message' => 'Thanks']);
  exit;
}

if ($name === '' || strlen($name) < 2) {
  http_response_code(400);
  echo json_encode(['success' => false, 'message' => 'Full name is required']);
  exit;
}

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(400);
  echo json_encode(['success' => false, 'message' => 'A valid email is required']);
  exit;
}

if ($service === '') {
  http_response_code(400);
  echo json_encode(['success' => false, 'message' => 'Please select a service']);
  exit;
}

if ($message === '' || strlen($message) < 10) {
  http_response_code(400);
  echo json_encode(['success' => false, 'message' => 'Message must be at least 10 characters']);
  exit;
}

$to = 'info@avantcoretech.com';
$subject = 'AVANTCORE Contact — ' . $service;
$safePhone = $phone !== '' ? $phone : 'Not provided';

$body = "New contact form submission from avantcoretech.com\n\n"
  . "Name: {$name}\n"
  . "Email: {$email}\n"
  . "Phone: {$safePhone}\n"
  . "Service: {$service}\n\n"
  . "Message:\n{$message}\n";

$headers = [
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'From: AVANTCORE Website <info@avantcoretech.com>',
  'Reply-To: ' . $email,
  'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

if (!$sent) {
  http_response_code(500);
  echo json_encode([
    'success' => false,
    'message' => 'Server could not send email. Please try again later.',
  ]);
  exit;
}

echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
