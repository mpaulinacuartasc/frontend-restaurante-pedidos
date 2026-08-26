document.addEventListener('DOMContentLoaded', () => {
   
    const usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo'));
    if (usuarioActivo && usuarioActivo.user) {
        const spanUser = document.querySelector('.w3-bar-item span.fw-bold');
        if (spanUser) {
            spanUser.textContent = usuarioActivo.user;
        }
    }


    const botonesPedir = document.querySelectorAll('.btn-pedido');

    botonesPedir.forEach(boton => {
        boton.addEventListener('click', async (e) => {
            
            const formulario = e.target.closest('form');
            if (!formulario) return;

        
            const selectPlatillo = formulario.querySelector('.platillo');
            const inputCliente = formulario.querySelector('.cliente');
            const inputCantidad = formulario.querySelector('.cantidad');
            const inputFecha = formulario.querySelector('.fecha');
            const inputObservaciones = formulario.querySelector('.observaciones');

           
            if (!inputCliente.value || !inputCantidad.value) {
                alert('Por favor, completa al menos el nombre del cliente y la cantidad.');
                return;
            }

           
            const contenedorMenu = formulario.closest('.w3-container.menu');
            let precioTexto = "0";
            const spanPrecio = contenedorMenu.querySelector('.precios');
            if (spanPrecio) {
              
                precioTexto = spanPrecio.textContent.replace('$', '').replace('.', '').trim();
            }

           
            const datosPedido = {
                platillo: selectPlatillo.value,
                precio: parseInt(precioTexto) || 0,
                mesa: 1, // Puedes ajustarlo si agregas un selector de mesa luego
                cantidad: parseInt(inputCantidad.value),
                observaciones: inputObservaciones ? inputObservaciones.value : '',
                cliente: inputCliente.value,
                fecha: inputFecha ? inputFecha.value : new Date().toISOString().slice(0,16)
            };

            try {
                // Petición POST al backend para crear el pedido
                const respuesta = await fetch('http://localhost:3005/pedido', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(datosPedido)
                });

                if (respuesta.ok) {
                    alert('¡Pedido creado y enviado a la cocina con éxito!');
                    formulario.reset(); // Limpia los campos del formulario
                } else {
                    const errorData = await respuesta.json();
                    alert(errorData.message || 'Hubo un error al registrar el pedido.');
                }

            } catch (error) {
                console.error('Error de red:', error);
                alert('No se pudo conectar con el servidor para guardar el pedido.');
            }
        });
    });
});