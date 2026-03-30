<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");


$data = json_decode(file_get_contents("php://input"), true);

if ($data) {
   
    $name = htmlspecialchars($data['name']);
    $email = htmlspecialchars($data['email']);
    $subject = htmlspecialchars($data['subject']);
    $phone = htmlspecialchars($data['phone']);
    $messageText = htmlspecialchars($data['message']);

   
    $to = "support@coloratoglobal.com";  
    $subjectLine = "New Contact Form Submission: " . $subject;

    $message = "You have received a new message from your website contact form:\n\n";
    $message .= "Name: " . $name . "\n";
    $message .= "Email: " . $email . "\n";
    $message .= "Phone: " . $phone . "\n\n";
    $message .= "Message:\n" . $messageText;

    $headers = "From: $email";

    if (mail($to, $subjectLine, $message, $headers)) {
        echo "Success";
    } else {
        echo "Failed to send email.";
    }
} else {
    echo "No data received.";
}
?>
