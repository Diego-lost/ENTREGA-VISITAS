<?php
include("conexion.php");

header("Content-Type: application/vnd.ms-excel");
header("Content-Disposition: attachment; filename=visitas.xls");
header("Pragma: no-cache");
header("Expires: 0");

echo "<table border='1'>";
echo "<tr>
<th>Nombre</th>
<th>DNI</th>
<th>Visitado</th>
<th>Despacho</th>
<th>Fecha</th>
<th>Entrada</th>
<th>Salida</th>
<th>Tiempo</th>
</tr>";

$sql = "SELECT 
p.nombre,
p.dni,
v.persona_visitada,
d.nombre AS despacho,
v.fecha,
v.hora_entrada,
v.hora_salida,
TIMEDIFF(v.hora_salida, v.hora_entrada) AS tiempo
FROM visita v
JOIN persona p ON v.id_persona = p.id_persona
JOIN despacho d ON v.id_despacho = d.id_despacho";

$result = $conn->query($sql);

while ($row = $result->fetch_assoc()) {

    echo "<tr>
        <td>{$row['nombre']}</td>
        <td>{$row['dni']}</td>
        <td>{$row['persona_visitada']}</td>
        <td>{$row['despacho']}</td>
        <td>{$row['fecha']}</td>
        <td>{$row['hora_entrada']}</td>
        <td>{$row['hora_salida']}</td>
        <td>{$row['tiempo']}</td>
    </tr>";
}

echo "</table>";
?>