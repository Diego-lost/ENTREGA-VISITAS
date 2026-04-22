<?php
include("conexion.php");

$nombre = $_GET['nombre'] ?? '';
$nombre = trim($nombre);

$data = [];

if ($nombre == "") {

    // =========================
    // 🔵 TOTAL GENERAL
    // =========================
    $sql = "SELECT fecha, COUNT(*) as total
            FROM visita
            GROUP BY fecha
            ORDER BY fecha DESC";

    $result = $conn->query($sql);

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode([
        "tipo" => "total",
        "data" => $data
    ]);

} else {

    // =========================
    // 🟢 POR PERSONA
    // =========================
    $sql = "SELECT 
        p.nombre,
        v.fecha,
        v.hora_entrada,
        v.hora_salida,
        TIMEDIFF(v.hora_salida, v.hora_entrada) AS tiempo
    FROM visita v
    JOIN persona p ON v.id_persona = p.id_persona
    WHERE p.nombre LIKE ?
    ORDER BY v.fecha DESC";

    $stmt = $conn->prepare($sql);
    $like = "%$nombre%";
    $stmt->bind_param("s", $like);
    $stmt->execute();

    $result = $stmt->get_result();

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode([
        "tipo" => "persona",
        "data" => $data
    ]);
}
?>