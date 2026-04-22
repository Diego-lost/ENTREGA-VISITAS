<?php
include("conexion.php");

$id = $_POST['id'] ?? 0;

$stmt = $conn->prepare("
UPDATE visita 
SET hora_salida = CURTIME() 
WHERE id_visita = ?
");

$stmt->bind_param("i", $id);
$stmt->execute();

echo "ok";
?>