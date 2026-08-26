document.addEventListener('DOMContentLoaded', () => {
    const btnIniciar = document.querySelector('.btn-iniciar');

    if (btnIniciar) {
        btnIniciar.addEventListener('click', async () => {
            const userInput = document.getElementById('user').value.trim();
            const passwordInput = document.getElementById('password').value.trim();

            if (!userInput || !passwordInput) {
                alert('Por favor, completa todos los campos.');
                return;
            }

            try {
                // Petición POST al backend en el puerto 3005
                const respuesta = await fetch('http://localhost:3005/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        user: userInput,
                        password: passwordInput
                    })
                });

                const resultado = await respuesta.json();

                if (respuesta.ok) {
                    alert('¡Inicio de sesión exitoso!');
                    
                    // Guardamos los datos del usuario en el localStorage
                    localStorage.setItem('usuarioActivo', JSON.stringify(resultado));

                    // Redirección inteligente según el rol que viene de la base de datos
                    const rol = resultado.rol ? resultado.rol.toLowerCase() : '';

                    if (rol === 'cajero') {
                        window.location.href = 'cajero.html'; // Asegúrate de crear esta vista
                    } else if (rol === 'chef') {
                        window.location.href = 'chef.html';   // Asegúrate de crear esta vista
                    } else if (rol === 'mesero') {
                        window.location.href = 'mesero.html'; // Asegúrate de crear esta vista
                    } else {
                        alert('Rol no reconocido en el sistema.');
                    }

                } else {
                    alert(resultado.message || 'Usuario o contraseña incorrectos.');
                }

            } catch (error) {
                console.error('Error de conexión:', error);
                alert('No se pudo conectar con el servidor. Asegúrate de que el backend esté encendido.');
            }
        });
    }
});