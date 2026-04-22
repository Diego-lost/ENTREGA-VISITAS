
// =======================
// MENSAJES PRO (MEJORADO)
// =======================
function mostrarMensaje(texto, color = "green") {

    let msg = document.getElementById("mensaje");

    if (!msg) return;

    msg.textContent = texto;
    msg.style.color = color;
    msg.style.display = "block";
    msg.style.opacity = "1";

    // efecto suave (nivel pro)
    msg.style.transition = "0.3s ease";

    setTimeout(() => {
        msg.style.opacity = "0";
        setTimeout(() => {
            msg.style.display = "none";
        }, 300);
    }, 2500);
}

// =======================
// LOADING MEJORADO
// =======================
function loading(show = true) {

    let tabla = document.getElementById("tabla");
    if (!tabla) return;

    if (show) {
        tabla.innerHTML = `
        <tr>
            <td colspan='9' style='text-align:center; padding:20px;'>
                ⏳ Cargando datos...
            </td>
        </tr>`;
    }
}

// =======================
// LOGIN (MEJOR VALIDACIÓN)
// =======================
function login() {

    let usuario = document.getElementById("usuario");
    let password = document.getElementById("password");

    if (!usuario?.value || !password?.value) {
        mostrarMensaje("⚠ Completa los campos", "red");
        return;
    }

    let datos = new FormData();
    datos.append("usuario", usuario.value.trim());
    datos.append("password", password.value.trim());

    fetch("login.php", {
        method: "POST",
        body: datos
    })
    .then(res => res.text())
    .then(r => {

        if (r.trim() === "ok") {
            mostrarMensaje("✔ Bienvenido");
            setTimeout(() => {
                window.location.href = "dashboard.php";
            }, 800);
        } else {
            mostrarMensaje("❌ Usuario o contraseña incorrecta", "red");
        }
    })
    .catch(() => {
        mostrarMensaje("❌ Error de conexión", "red");
    });
}

// =======================
// REGISTRAR ENTRADA (OPTIMIZADO)
// =======================
function registrarEntrada(event) {

    let nombre = document.getElementById("nombre");
    let dni = document.getElementById("dni");
    let visitado = document.getElementById("visitado");
    let despacho = document.getElementById("despacho");

    if (!nombre?.value || !dni?.value || !visitado?.value || !despacho?.value) {
        mostrarMensaje("⚠ Completa todos los campos", "red");
        return;
    }

    let btn = event?.target;
    if (btn) btn.disabled = true;

    let datos = new FormData();
    datos.append("nombre", nombre.value.trim());
    datos.append("dni", dni.value.trim());
    datos.append("visitado", visitado.value.trim());
    datos.append("despacho", despacho.value.trim());

    fetch("registrar_entrada.php", {
        method: "POST",
        body: datos
    })
    .then(res => res.text())
    .then(r => {

        if (r.includes("correctamente")) {
            mostrarMensaje("✔ Registro exitoso");
            limpiarCampos();
            cargarVisitas();
        } else {
            mostrarMensaje(r, "red");
        }
    })
    .catch(err => {
        console.error(err);
        mostrarMensaje("❌ Error al registrar", "red");
    })
    .finally(() => {
        if (btn) btn.disabled = false;
    });
}

// =======================
// REGISTRAR SALIDA (MEJORADO)
// =======================
function registrarSalida(id, event) {

    let btn = event?.target;
    if (btn) btn.disabled = true;

    let datos = new FormData();
    datos.append("id", id);

    fetch("registrar_salida.php", {
        method: "POST",
        body: datos
    })
    .then(res => res.text())
    .then(() => {
        mostrarMensaje("✔ Salida registrada");
        cargarVisitas();
    })
    .catch(err => {
        console.error(err);
        mostrarMensaje("❌ Error en salida", "red");
    })
    .finally(() => {
        if (btn) btn.disabled = false;
    });
}

// =======================
// CARGAR VISITAS (OPTIMIZADO)
// =======================
function cargarVisitas() {

    let tabla = document.getElementById("tabla");
    if (!tabla) return;

    loading(true);

    fetch("obtener_visitas.php")
    .then(res => res.json())
    .then(data => {

        tabla.innerHTML = "";

        if (!data.length) {
            tabla.innerHTML = "<tr><td colspan='9'>Sin registros</td></tr>";
            return;
        }

        let activos = 0;
        let finalizados = 0;

        let html = "";

        data.forEach(v => {

            if (!v.hora_salida) activos++;
            else finalizados++;

            html += `
            <tr>
                <td>${v.nombre}</td>
                <td>${v.dni}</td>
                <td>${v.persona_visitada}</td>
                <td>${v.despacho}</td>
                <td>${v.fecha}</td>
                <td>${v.hora_entrada}</td>
                <td>${v.hora_salida ?? "-"}</td>
                <td>${v.tiempo ?? "-"}</td>
                <td>
                    ${!v.hora_salida
                        ? `<button onclick="registrarSalida(${v.id_visita}, event)">Salida</button>`
                        : "✔"}
                </td>
            </tr>`;
        });

        tabla.innerHTML = html;

        document.getElementById("total").textContent = data.length;
        document.getElementById("activos").textContent = activos;
        document.getElementById("finalizados").textContent = finalizados;

    })
    .catch(err => {
        console.error(err);
        mostrarMensaje("❌ Error al cargar datos", "red");
    });
}

// =======================
// FILTRAR (MEJOR PERFORMANCE)
// =======================
function filtrar() {

    let fecha = document.getElementById("filtroFecha").value;
    let despacho = document.getElementById("filtroDespacho").value.toLowerCase();

    let tabla = document.getElementById("tabla");
    if (!tabla) return;

    loading(true);

    fetch("obtener_visitas.php")
    .then(res => res.json())
    .then(data => {

        let filtrados = data.filter(v =>
            (!fecha || v.fecha === fecha) &&
            (!despacho || v.despacho.toLowerCase().includes(despacho))
        );

        if (!filtrados.length) {
            tabla.innerHTML = "<tr><td colspan='9'>Sin resultados</td></tr>";
            return;
        }

        let activos = 0;
        let finalizados = 0;

        let html = "";

        filtrados.forEach(v => {

            if (!v.hora_salida) activos++;
            else finalizados++;

            html += `
            <tr>
                <td>${v.nombre}</td>
                <td>${v.dni}</td>
                <td>${v.persona_visitada}</td>
                <td>${v.despacho}</td>
                <td>${v.fecha}</td>
                <td>${v.hora_entrada}</td>
                <td>${v.hora_salida ?? "-"}</td>
                <td>${v.tiempo ?? "-"}</td>
                <td>
                    ${!v.hora_salida
                        ? `<button onclick="registrarSalida(${v.id_visita}, event)">Salida</button>`
                        : "✔"}
                </td>
            </tr>`;
        });

        tabla.innerHTML = html;

        document.getElementById("total").textContent = filtrados.length;
        document.getElementById("activos").textContent = activos;
        document.getElementById("finalizados").textContent = finalizados;

        mostrarMensaje("✔ Filtro aplicado");

    })
    .catch(err => {
        console.error(err);
        mostrarMensaje("❌ Error al filtrar", "red");
    });
}

// =======================
// RESTO SE MANTIENE IGUAL
// (exportarCSV, reportes, tiempoPromedio, etc.)
// =======================
function cargarDashboard() {

    fetch("dashboard_data.php")
    .then(res => res.json())
    .then(data => {

        document.getElementById("total").textContent = data.total;
        document.getElementById("activos").textContent = data.activos;
        document.getElementById("finalizados").textContent = data.finalizados;

    })
    .catch(err => console.error(err));
}
function exportarCSV() {
    window.location.href = "exportar_csv.php";
}

function notificar(mensaje, tipo = "info") {

    let contenedor = document.getElementById("notificaciones");

    let div = document.createElement("div");
    div.classList.add("notif");
    div.classList.add(tipo);
    div.textContent = mensaje;

    contenedor.appendChild(div);

    setTimeout(() => {
        div.remove();
    }, 3000);
}
function reportePorDia() {

    fetch("obtener_visitas.php")
    .then(res => res.json())
    .then(data => {

        let conteo = {};

        data.forEach(v => {
            conteo[v.fecha] = (conteo[v.fecha] || 0) + 1;
        });

        let texto = "📊 Visitas por día:\n\n";

        for (let fecha in conteo) {
            texto += `${fecha}: ${conteo[fecha]} visitas\n`;
        }

        notificar("Reporte generado correctamente", "success");

        alert(texto); // opcional visual rápida

    })
    .catch(() => {
        notificar("Error al generar reporte", "error");
    });
}
function tiempoPromedio() {

    fetch("obtener_visitas.php")
    .then(res => res.json())
    .then(data => {

        let total = 0;
        let count = 0;

        data.forEach(v => {

            if (v.hora_salida) {

                let entrada = new Date("2024-01-01 " + v.hora_entrada);
                let salida = new Date("2024-01-01 " + v.hora_salida);

                total += (salida - entrada);
                count++;
            }
        });

        if (count === 0) {
            notificar("No hay datos para calcular", "error");
            return;
        }

        let promedio = total / count / 1000;

        let horas = Math.floor(promedio / 3600);
        let minutos = Math.floor((promedio % 3600) / 60);

        notificar(`⏱ Tiempo promedio: ${horas}h ${minutos}m`, "info");

    })
    .catch(() => {
        notificar("Error en cálculo", "error");
    });
}
function reporte(nombre = "") {

    fetch(`reportes.php?nombre=${nombre}`)
    .then(res => res.json())
    .then(resp => {

        if (resp.tipo === "total") {

            let texto = "📊 VISITAS POR DÍA (TOTAL)\n\n";

            resp.data.forEach(v => {
                texto += `${v.fecha} → ${v.total} visitas\n`;
            });

            notificar("Reporte total generado", "success");
            alert(texto);

        } else {

            let texto = "👤 REPORTE POR PERSONA\n\n";

            let totalVisitas = 0;
            let tiempoTotal = 0;

            resp.data.forEach(v => {

                totalVisitas++;

                texto += `
Fecha: ${v.fecha}
Entrada: ${v.hora_entrada}
Salida: ${v.hora_salida}
Tiempo: ${v.tiempo ?? "En curso"}
----------------------\n`;

                if (v.tiempo) {

                    let partes = v.tiempo.split(":");
                    tiempoTotal += (parseInt(partes[0]) * 3600) +
                                   (parseInt(partes[1]) * 60) +
                                   parseInt(partes[2]);
                }
            });

            let horas = Math.floor(tiempoTotal / 3600);
            let minutos = Math.floor((tiempoTotal % 3600) / 60);

            texto += `\n📌 TOTAL VISITAS: ${totalVisitas}`;
            texto += `\n⏱ TIEMPO TOTAL: ${horas}h ${minutos}m`;

            notificar("Reporte de persona generado", "success");
            alert(texto);
        }

    })
    .catch(() => {
        notificar("Error en reporte", "error");
    });
}
function buscarVisitante() {

    let texto = document.getElementById("buscarNombre").value.toLowerCase();
    let filas = document.querySelectorAll("#tabla tr");

    filas.forEach(fila => {

        let nombre = fila.children[0]?.textContent.toLowerCase();

        if (nombre && nombre.includes(texto)) {
            fila.style.display = "";
        } else {
            fila.style.display = "none";
        }
    });
}

function registrarQueja() {

    let nombre = document.getElementById("nombreQueja").value;
    let desc = document.getElementById("descripcionQueja").value;

    if (!nombre || !desc) {
        notificar("Completa todos los campos", "error");
        return;
    }

    let div = document.createElement("div");
    div.classList.add("notif", "info");
    div.innerHTML = `<b>${nombre}</b><br>${desc}`;

    document.getElementById("listaQuejas").appendChild(div);

    notificar("Queja registrada", "success");

    document.getElementById("nombreQueja").value = "";
    document.getElementById("descripcionQueja").value = "";
}