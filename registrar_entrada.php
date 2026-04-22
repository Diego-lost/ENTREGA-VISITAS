<?php
include("conexion.php");

$nombre = $_POST['nombre'] ?? '';
$dni = $_POST['dni'] ?? '';
$visitado = $_POST['visitado'] ?? '';
$despacho = $_POST['despacho'] ?? '';

if (!$nombre || !$dni || !$visitado || !$despacho) {
    die("Datos incompletos");
}

// PERSONA
$stmt = $conn->prepare("SELECT id_persona FROM persona WHERE dni=?");
$stmt->bind_param("s", $dni);
$stmt->execute();
$res = $stmt->get_result();

if ($res->num_rows > 0) {
    $id_persona = $res->fetch_assoc()['id_persona'];
} else {
    $stmt = $conn->prepare("INSERT INTO persona(nombre,dni) VALUES(?,?)");
    $stmt->bind_param("ss", $nombre, $dni);
    $stmt->execute();
    $id_persona = $stmt->insert_id;
}

// DESPACHO
$stmt = $conn->prepare("SELECT id_despacho FROM despacho WHERE nombre=?");
$stmt->bind_param("s", $despacho);
$stmt->execute();
$res = $stmt->get_result();

if ($res->num_rows > 0) {
    $id_despacho = $res->fetch_assoc()['id_despacho'];
} else {
    $stmt = $conn->prepare("INSERT INTO despacho(nombre) VALUES(?)");
    $stmt->bind_param("s", $despacho);
    $stmt->execute();
    $id_despacho = $stmt->insert_id;
}

// VISITA
$stmt = $conn->prepare("
INSERT INTO visita(id_persona,id_despacho,persona_visitada,fecha,hora_entrada)
VALUES(?,?,?,CURDATE(),CURTIME())
");

$stmt->bind_param("iis", $id_persona, $id_despacho, $visitado);
$stmt->execute();

echo "correctamente";
?>