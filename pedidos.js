document.addEventListener('DOMContentLoaded', () => {
    const tablaPedidos = document.querySelector('#PorPreparar tbody');

    async function cargarPedidos() {
        try {
            const respuesta = await fetch('http://localhost:3005/pedidos');
            if (!respuesta.ok) throw new Error('No se pudo obtener la lista de pedidos');
            
            const pedidos = await respuesta.json();
            tablaPedidos.innerHTML = '';

            if (pedidos.length === 0) {
                tablaPedidos.innerHTML = `<tr><td colspan="4" class="text-center text-muted">No hay pedidos registrados.</td></tr>`;
                return;
            }

            pedidos.forEach(p => {
                const fila = document.createElement('tr');
                fila.innerHTML = `
                    <td class="fs-4">${p.platillo} <br><small class="text-muted">Cliente: ${p.cliente} (${p.cantidad})</small></td>
                    <td class="fs-4">Mesa ${p.mesa}</td>
                    <td class="fs-4"><span class="badge bg-secondary">${p.estado || 'pendiente'}</span></td>
                    <td>
                        <button class="btn btn-danger btn-sm btn-eliminar fs-5" data-id="${p.id}">Eliminar</button>
                    </td>
                `;
                tablaPedidos.appendChild(fila);
            });

            agregarEventosEliminar();

        } catch (error) {
            console.error('Error:', error);
            tablaPedidos.innerHTML = `<tr><td colspan="4" class="text-center text-danger">Error al conectar con el servidor.</td></tr>`;
        }
    }

    
    function agregarEventosEliminar() {
        document.querySelectorAll('.btn-eliminar').forEach(boton => {
            boton.addEventListener('click', async (e) => {
                const id = e.target.getAttribute('data-id');
                if (confirm(`¿Estás seguro de eliminar este pedido?`)) {
                    try {
                      
                        const respuesta = await fetch('http://localhost:3005/pedido', {
                            method: 'DELETE',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({
                                id: parseInt(id)
                            })
                        });

                        if (respuesta.ok) {
                            alert('Pedido eliminado correctamente');
                            cargarPedidos();
                        } else {
                            alert('No se pudo eliminar el pedido.');
                        }
                    } catch (err) {
                        console.error('Error de red:', err);
                    }
                }
            });
        });
    }

    cargarPedidos();
});