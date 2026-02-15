<?php
// Check if the email GET variable is set
if(isset($_GET['email']) && filter_var($_GET['email'], FILTER_VALIDATE_EMAIL)) {
    $subscriberEmail = $_GET['email'];

    // Mailchimp API credentials (loaded from environment variables)
    $apiKey = getenv('MAILCHIMP_API_KEY');
    $listId = getenv('MAILCHIMP_LIST_ID') ?: '9d8227c267';
    $serverPrefix = getenv('MAILCHIMP_SERVER_PREFIX') ?: 'us9';

    // Mailchimp API URL
    $url = 'https://' . $serverPrefix . '.api.mailchimp.com/3.0/lists/' . $listId . '/members/';

    // Subscriber data
    $data = [
        'email_address' => $subscriberEmail,
        'status'        => 'subscribed', // Use 'pending' to send a confirmation email
    ];

    // Setup cURL
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_USERPWD, 'user:' . $apiKey);
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 10);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));

    // Execute cURL
    $response = curl_exec($ch);

    // Check for cURL errors
    if (curl_error($ch)) {
        echo curl_error($ch);
    } else {
        // Print server response
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        // echo 'Server response code: ' . $httpCode . "\n";
        echo $response;
    }

    // Close cURL session
    curl_close($ch);

} else {
    echo 'Invalid or no email address provided.';
}
?>
