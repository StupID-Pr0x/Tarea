const sesion = JSON.parse(sessionStorage.getItem('usuarioActivo'));

if (sesion === null || sesion.rol !== 'guia') {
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

function crearReto() {
    const titulo = document.getElementById('titulo').value;
    const descripcion = document.getElementById('descripcion').value;
    const puntos = document.getElementById('puntos').value;
    const mensaje = document.getElementById('mensaje');

    if (titulo === '' || descripcion === '' || puntos === '') {
        mensaje.innerHTML = 'Llena todos los campos';
        return;
    }

    const retos = obtenerRetos();
    const nuevoReto = {
        id: retos.length + 1,
        titulo: titulo,
        descripcion: descripcion,
        puntos: Number(puntos)
    };

    retos.push(nuevoReto);
    localStorage.setItem('retosEco', JSON.stringify(retos));

    document.getElementById('titulo').value = '';
    document.getElementById('descripcion').value = '';
    document.getElementById('puntos').value = '';
    mensaje.innerHTML = '';

    mostrarRetos();
}

function mostrarRetos() {
    const contenedor = document.getElementById('contenedorRetos');
    const retos = obtenerRetos();
    let datos = "";

    retos.forEach(reto => {
        datos += `
        <div class="col-12 col-md-6 col-lg-4 d-flex justify-content-center mb-4">
            <div class="card" style="width: 18rem;">
                <div class="card-body">
                    <h5 class="card-title">${reto.titulo}</h5>
                    <p class="card-text">${reto.descripcion}</p>
                    <label for="puntos${reto.id}" class="form-label small">Puntos</label>
                    <input type="number" id="puntos${reto.id}" class="form-control mb-3" value="${reto.puntos}">
                    <button type="button" onclick="actualizarPuntos(${reto.id})" class="btn btn-dark">
                        Guardar cambios
                    </button>
                </div>
            </div>
        </div>
        `;
    });

    contenedor.innerHTML = datos;
}

function actualizarPuntos(id) {
    const retos = obtenerRetos();
    const nuevosPuntos = document.getElementById('puntos' + id).value;

    if (nuevosPuntos === '') {
        return;
    }

    for (let i = 0; i < retos.length; i++) {
        if (retos[i].id === id) {
            retos[i].puntos = Number(nuevosPuntos);
        }
    }

    localStorage.setItem('retosEco', JSON.stringify(retos));
    mostrarRetos();
}

function cerrarSesion() {
    sessionStorage.removeItem('usuarioActivo');
    window.location.href = 'login.html';
}

mostrarRetos();
