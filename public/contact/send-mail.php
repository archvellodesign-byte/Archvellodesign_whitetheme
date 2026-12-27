
<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header('Content-Type: application/json; charset=UTF-8');

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const MAX_FILES = 5;

function response($status, $message, $httpCode = 200)
{
    http_response_code($httpCode);

    echo json_encode([
        'status' => $status,
        'message' => $message
    ]);

    exit;
}

function escapeHtml($value)
{
    return htmlspecialchars(
        (string) $value,
        ENT_QUOTES | ENT_SUBSTITUTE,
        'UTF-8'
    );
}

// Allow GET for API testing
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    response(true, 'Archvello Design API is working');
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: GET, POST');
    response(false, 'Method not allowed', 405);
}

// Validate request
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';

if (stripos($contentType, 'application/json') !== 0) {
    response(false, 'Invalid content type', 415);
}

$autoload = dirname(__DIR__, 2) . '/vendor/autoload.php';
$configPath = dirname(__DIR__, 2) . '/private/mail-config.php';

if (!file_exists($autoload) || !file_exists($configPath)) {
    error_log('PHPMailer or mail configuration missing.');
    response(false, 'Email service is not configured', 500);
}

require $autoload;

$config = require $configPath;

// Decode JSON
$body = json_decode(file_get_contents('php://input'), true);

if (!is_array($body)) {
    response(false, 'Invalid JSON request', 400);
}

// Honeypot spam protection
if (!empty($body['website'])) {
    response(true, 'Your enquiry has been submitted successfully.');
}

// Validate fields
$fullName = trim($body['fullName'] ?? '');
$company = trim($body['company'] ?? '');
$email = trim($body['email'] ?? '');
$phone = trim($body['phone'] ?? '');
$country = trim($body['country'] ?? '');

$projectType = trim($body['projectType'] ?? '');
$service = trim($body['service'] ?? '');
$projectSize = trim($body['projectSize'] ?? '');
$timeline = trim($body['timeline'] ?? '');
$requirements = trim($body['requirements'] ?? '');

$consent = $body['consent'] ?? false;
$files = $body['files'] ?? [];

if (
    $fullName === '' ||
    $company === '' ||
    $email === '' ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $projectType === '' ||
    $service === '' ||
    $projectSize === '' ||
    $timeline === '' ||
    strlen($requirements) < 10 ||
    $consent !== true
) {
    response(false, 'Please provide valid enquiry details', 422);
}

// Field length validation
if (
    strlen($fullName) > 120 ||
    strlen($company) > 120 ||
    strlen($email) > 255 ||
    strlen($phone) > 30 ||
    strlen($country) > 80 ||
    strlen($projectType) > 100 ||
    strlen($service) > 100 ||
    strlen($projectSize) > 100 ||
    strlen($timeline) > 100 ||
    strlen($requirements) > 2000
) {
    response(false, 'One or more fields exceed the allowed length', 422);
}

// Validate attachments
if (!is_array($files) || count($files) > MAX_FILES) {
    response(false, 'Maximum 5 attachments are allowed', 422);
}

$allowedExtensions = [
    'pdf', 'dwg', 'dxf', 'zip',
    'jpg', 'jpeg', 'png'
];

$attachments = [];
$totalFileSize = 0;

foreach ($files as $file) {

    if (
        !is_array($file) ||
        empty($file['filename']) ||
        empty($file['content'])
    ) {
        response(false, 'Invalid attachment', 422);
    }

    $filename = basename(trim($file['filename']));
    $content = trim($file['content']);

    if (
        $filename === '' ||
        strlen($filename) > 200
    ) {
        response(false, 'Invalid attachment filename', 422);
    }

    $extension = strtolower(
        pathinfo($filename, PATHINFO_EXTENSION)
    );

    if (!in_array($extension, $allowedExtensions, true)) {
        response(false, 'Unsupported attachment format', 422);
    }

    // Decode base64
    $binary = base64_decode($content, true);

    if (
        $binary === false ||
        base64_encode($binary) !== $content ||
        strlen($binary) === 0
    ) {
        response(false, 'Invalid attachment content', 422);
    }

    $fileSize = strlen($binary);

    $totalFileSize += $fileSize;

    if ($totalFileSize > MAX_FILE_SIZE) {
        response(
            false,
            'Total attachment size must not exceed 2 MB',
            422
        );
    }

    // Determine MIME type
    $mimeTypes = [
        'pdf' => 'application/pdf',
        'dwg' => 'application/acad',
        'dxf' => 'application/dxf',
        'zip' => 'application/zip',
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'png' => 'image/png'
    ];

    $attachments[] = [
        'filename' => $filename,
        'content' => $binary,
        'mime' => $mimeTypes[$extension]
    ];
}

// Prepare email fields
$fields = [
    ['Full Name', $fullName],
    ['Company', $company],
    ['Business Email', $email],
    ['Phone / WhatsApp', $phone ?: 'Not provided'],
    ['Country', $country ?: 'Not provided'],
    ['Project Type', $projectType],
    ['Service Required', $service],
    ['Project Size', $projectSize],
    ['Required Timeline', $timeline],
    ['Project Requirements', $requirements],
    ['Consent', 'Accepted'],
    [
        'Attachments',
        count($attachments)
            ? implode(', ', array_column($attachments, 'filename'))
            : 'No attachments'
    ]
];

// Generate HTML rows
$tableRows = '';

foreach ($fields as [$label, $value]) {

    $tableRows .= '
        <tr>
            <td style="
                padding:12px;
                background:#f5f5f5;
                border:1px solid #ddd;
                width:35%;
                font-weight:bold;
            ">
                ' . escapeHtml($label) . '
            </td>

            <td style="
                padding:12px;
                border:1px solid #ddd;
                white-space:pre-wrap;
                overflow-wrap:anywhere;
            ">
                ' . escapeHtml($value) . '
            </td>
        </tr>
    ';
}

// Initialize PHPMailer
$mail = new PHPMailer(true);

try {

    // Zoho SMTP
    $mail->isSMTP();
    $mail->Host = $config['smtp_host'];
    $mail->SMTPAuth = true;

    $mail->Username = $config['smtp_username'];
    $mail->Password = $config['smtp_password'];

    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = (int) $config['smtp_port'];

    $mail->CharSet = 'UTF-8';
    $mail->Timeout = 20;

    // Sender
    $mail->setFrom(
        $config['from_email'],
        $config['from_name']
    );

    // Receiver
    $mail->addAddress(
        $config['receiver_email']
    );

    // Reply to customer
    $mail->addReplyTo($email, $fullName);

    // Email subject
    $mail->Subject = 'New Project Enquiry | Archvello Design';

    // Email body
    $mail->isHTML(true);

    $mail->Body = '
        <div style="
            font-family:Arial,sans-serif;
            max-width:700px;
            margin:auto;
            border:1px solid #ddd;
            color:#222;
        ">

            <div style="
                background:#202020;
                color:#fff;
                padding:25px;
            ">
                <h2>ARCHVELLO DESIGN</h2>
                <p>New Project Enquiry</p>
            </div>

            <div style="padding:25px;">

                <p>Dear Archvello Design Team,</p>

                <p>
                    You have received a new project enquiry
                    from your website.
                </p>

                <table style="
                    width:100%;
                    border-collapse:collapse;
                    font-size:14px;
                ">
                    ' . $tableRows . '
                </table>

                <p>
                    Please contact the customer regarding
                    their project requirements.
                </p>

                <p>
                    Regards,<br>
                    Archvello Design Website
                </p>

            </div>

            <div style="
                background:#f5f5f5;
                padding:15px;
                text-align:center;
                font-size:12px;
            ">
                This email was generated automatically
                from the Archvello Design website.
            </div>

        </div>
    ';

    $mail->AltBody = implode(
        "\n\n",
        array_map(
            fn($field) => $field[0] . ': ' . $field[1],
            $fields
        )
    );

    // Add attachments
    foreach ($attachments as $attachment) {

        $mail->addStringAttachment(
            $attachment['content'],
            $attachment['filename'],
            PHPMailer::ENCODING_BASE64,
            $attachment['mime']
        );
    }

    // Send email
    $mail->send();

    response(
        true,
        'Your enquiry has been submitted successfully.'
    );

} catch (Exception $e) {

    error_log(
        'Archvello PHPMailer Error: ' . $mail->ErrorInfo
    );

    response(
        false,
        'Unable to send email. Please try again.',
        502
    );
}
