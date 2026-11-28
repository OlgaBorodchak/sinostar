<?php
// Kontaktformular-Handler.
// Geheime Daten (reCAPTCHA-Secret, Empfänger) liegen in config.php,
// die NICHT im Git-Repository ist. Vorlage: config.example.php
$config = require __DIR__ . '/config.php';

header('Content-Type: text/plain; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Ungültige Anfrage.');
}

// reCAPTCHA v3 prüfen
$token = $_POST['g-recaptcha-response'] ?? '';
$ch = curl_init('https://www.google.com/recaptcha/api/siteverify');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => http_build_query([
        'secret' => $config['recaptcha_secret'],
        'response' => $token,
        'remoteip' => $_SERVER['REMOTE_ADDR'] ?? '',
    ]),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 10,
]);
$result = json_decode((string) curl_exec($ch), true);
curl_close($ch);

if (empty($result['success']) || ($result['score'] ?? 0) < 0.3) {
    http_response_code(400);
    exit('reCAPTCHA-Prüfung fehlgeschlagen. Bitte versuchen Sie es erneut.');
}

// Eingaben prüfen
$name = trim((string) ($_POST['name'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    exit('Bitte füllen Sie alle Felder korrekt aus.');
}

// Zeilenumbrüche aus Header-Werten entfernen (Schutz vor Header-Injection)
$clean = fn(string $s): string => str_replace(["\r", "\n"], ' ', $s);

// "From" muss eine Adresse der eigenen Domain sein, sonst landet die Mail im Spam.
// Die Adresse des Besuchers kommt in "Reply-To".
$headers = 'From: ' . $config['mail_from'] . "\r\n"
    . 'Reply-To: ' . $clean($email) . "\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n";

$subject = '=?UTF-8?B?' . base64_encode('Neue Nachricht über sinostar.at von ' . $clean($name)) . '?=';
$body = "Name: $name\nE-Mail: $email\n\nNachricht:\n$message\n";

if (mail($config['mail_to'], $subject, $body, $headers)) {
    echo 'Vielen Dank für Ihre Nachricht. Wir melden uns bald bei Ihnen.';
} else {
    http_response_code(500);
    echo 'Beim Senden ist ein Fehler aufgetreten. Bitte schreiben Sie uns direkt per E-Mail.';
}
