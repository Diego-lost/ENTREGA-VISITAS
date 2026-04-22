<?php

$host = "localhost";
$user = "root";
$pass = "";
$db   = "visitantes";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}

// 🔥 seguridad básica
$conn->set_charset("utf8");

?>