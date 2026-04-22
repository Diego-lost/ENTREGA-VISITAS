<?php
session_start();
include("conexion.php");

$user = $_POST['usuario'] ?? '';
$pass = $_POST['password'] ?? '';

$sql = "SELECT * FROM usuario WHERE usuario=? AND password=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $user, $pass);
$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows > 0) {

    $_SESSION['usuario'] = $user;

    echo "ok";
} else {
    echo "error";
}
?>