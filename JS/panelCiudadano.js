const sesion = JSON.parse(sessionStorage.getItem('usuarioActivo'));

if (sesion === null || sesion.rol !== 'ciudadano') {
    window.location.href = 'login.html';
}

document.getElementById('nombreUsuario').innerHTML = sesion.usuario;

function obtenerRetos() {
    const retos = JSON.parse(localStorage.getItem('retosEco'));
    if (retos === null) {
        return [];
    }
    return retos;
}

function obtenerProgreso() {
    const progreso = JSON.parse(localStorage.getItem('progreso_ciudadano'));
    if (progreso === null) {
        return [];
    }
    return progreso;
}

function estaCompletado(retoId) {
    const progreso = obtenerProgreso();
    let completado = false;

    progreso.forEach(p => {
        if (p.usuario === sesion.usuario && p.retoId === retoId && p.completado === true) {
            completado = true;
        }
    });

    return completado;
}

function mostrarRetos() {
    const contenedor = document.getElementById('contenedorRetos');
    const retos = obtenerRetos();
    let datos = "";
    let total = 0;

    retos.forEach(reto => {
        let boton = "";

        if (estaCompletado(reto.id)) {
            total += reto.puntos;
            boton = `
            <button type="button" class="btn btn-success" disabled>
                <i class="bi bi-check-circle"></i> Completado
            </button>`;
        } else {
            boton = `
            <button type="button" onclick="completarReto(${reto.id})" class="btn btn-dark">
                Marcar como completado
            </button>`;
        }

        datos += `
        <div class="col-12 col-md-6 col-lg-4 d-flex justify-content-center mb-4">
            <div class="card" style="width: 18rem;">
                <div class="card-body">
                    <h5 class="card-title">${reto.titulo}</h5>
                    <p class="card-text">${reto.descripcion}</p>
                    <p class="card-text fw-bold">${reto.puntos} puntos</p>
                    ${boton}
                </div>
            </div>
        </div>
        `;
    });

    contenedor.innerHTML = datos;
    document.getElementById('totalPuntos').innerHTML = total;
}

function completarReto(retoId) {
    const progreso = obtenerProgreso();
    let existe = false;

    for (let i = 0; i < progreso.length; i++) {
        if (progreso[i].usuario === sesion.usuario && progreso[i].retoId === retoId) {
            progreso[i].completado = true;
            existe = true;
        }
    }

    if (existe === false) {
        progreso.push({ usuario: sesion.usuario, retoId: retoId, completado: true });
    }

    localStorage.setItem('progreso_ciudadano', JSON.stringify(progreso));
    mostrarRetos();
}

function cerrarSesion() {
    sessionStorage.removeItem('usuarioActivo');
    window.location.href = 'login.html';
}

mostrarRetos();
