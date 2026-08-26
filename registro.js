document.addEventListener('DOMContentLoaded', () => {
    const btnGuardar = document.querySelector('.btn-guardar');

    if (btnGuardar) {
        btnGuardar.addEventListener('click', async () => {
            
            const usuario = document.getElementById('user').value.trim();
            const nombre = document.getElementById('name').value.trim();
            const rol = document.getElementById('rol').value;
            const password = document.getElementById('password').value.trim();

            
            if (!usuario || !nombre || !password) {
                alert('Por favor, completa todos los campos.');
                return;
            }

            const datosUsuario = {
                user: usuario,
                name: nombre,
                rol: rol,
                password: password
            };

            try {
                
                const respuesta = await fetch('http://localhost:3005/registro', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(datosUsuario)
                });

                const resultado = await respuesta.json();

                if (respuesta.ok) {
                    alert('¡Usuario registrado con éxito!');
                    
                    window.location.href = 'index.html'; 
                } else {
                    alert('Error al registrar: ' + (resultado.mensaje || 'Inténtalo de nuevo'));
                }

            } catch (error) {
                console.error('Error de red:', error);
                alert('No se pudo conectar con el servidor para registrar el usuario.');
            }
        });
    }
});