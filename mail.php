<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'src/Exception.php';
require 'src/PHPMailer.php';
require 'src/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: contact.html");
    exit;
}

/* Honeypot */
if (!empty($_POST["website"])) {
    exit;
}

$name = trim($_POST["name"]);
$phone = trim($_POST["phone"]);
$email = trim($_POST["email"]);
$subject = trim($_POST["subject"]);
$message = trim($_POST["message"]);

$mail = new PHPMailer(true);

try{

    $mail->isSMTP();

    /* Bunları hosting aldıktan sonra dolduracağız */

    $mail->Host = "";

    $mail->SMTPAuth = true;

    $mail->Username = "";

    $mail->Password = "";

    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;

    $mail->Port = 587;

    $mail->CharSet = "UTF-8";

    $mail->setFrom("", "Ayaz Pompa");

    $mail->addAddress("");

    if(!empty($email)){
        $mail->addReplyTo($email,$name);
    }

    $mail->isHTML(true);

    $mail->Subject = "Yeni Servis Talebi";

    $mail->Body = "

    <h2>Yeni Servis Talebi</h2>

    <hr>

    <strong>Ad Soyad:</strong> {$name}<br>

    <strong>Telefon:</strong> {$phone}<br>

    <strong>E-Posta:</strong> {$email}<br>

    <strong>Konu:</strong> {$subject}<br><br>

    <strong>Mesaj:</strong><br>

    {$message}

    ";

    $mail->send();

    header("Location: contact.html?success=1#contact-form");

    exit;

}catch(Exception $e){

    header("Location: contact.html?error=1#contact-form");

    exit;

}