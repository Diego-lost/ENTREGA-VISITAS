<?php
include("conexion.php");

// TOTAL VISITAS
$total = $conn->query("SELECT COUNT(*) AS t FROM visita")->fetch_assoc()['t'];

// ACTIVOS
$activos = $conn->query("SELECT COUNT(*) AS t FROM visita WHERE hora_salida IS NULL")->fetch_assoc()['t'];

// FINALIZADOS
$finalizados = $conn->query("SELECT COUNT(*) AS t FROM visita WHERE hora_salida IS NOT NULL")->fetch_assoc()['t'];

// HOY
$hoy = $conn->query("SELECT COUNT(*) AS t FROM visita WHERE fecha = CURDATE()")->fetch_assoc()['t'];

echo json_encode([
    "total" => $total,
    "activos" => $activos,
    "finalizados" => $finalizados,
    "hoy" => $hoy
]);
?>