const usuarios = [
    { usuario: 'guia', contrasena: '1234', rol: 'guia' },
    { usuario: 'individuo', contrasena: '1234', rol: 'ciudadano' }
];

function iniciarSesion() {
    const usuario = document.getElementById('usuario').value;
    const contrasena = document.getElementById('contrasena').value;
    const mensaje = document.getElementById('mensaje');
    let encontrado = null;

    usuarios.forEach(u => {
        if (u.usuario === usuario && u.contrasena === contrasena) {
            encontrado = u;
        }
    });

    if (encontrado === null) {
        mensaje.innerHTML = 'Lo que pusiste fue incorrecto intenta otra vez';
        return;
    }

    const sesion = { usuario: encontrado.usuario, rol: encontrado.rol };
    sessionStorage.setItem('usuarioActivo', JSON.stringify(sesion));

    if (encontrado.rol === 'guia') {
        window.location.href = 'panelGuia.html';
    } else {
        window.location.href = 'panelCiudadano.html';
    }
}
