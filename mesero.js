document.addEventListener('DOMContentLoaded', () => {
    const tablaPorEntregar = document.querySelector('#PorEntregar tbody');
    const tablaEntregado = document.querySelector('#Entregado tbody');

    
    const porEntregarDiv = document.getElementById("PorEntregar");
    const entregadoDiv = document.getElementById("Entregado");
    if (porEntregarDiv) porEntregarDiv.style.display = "block";
    if (entregadoDiv) entregadoDiv.style.display = "block";

    async function cargarPedidosMesero() {
        try {
            
            const respuesta = await fetch('http://localhost:3005/mesero'); 
            if (!respuesta.ok) throw new Error('No se pudo conectar con el servidor');
            
            let data = await respuesta.json();

            console.log(data)
            const porEntregar = data.data.porEntregar;
            const entregado = data.data.entregado 

            tablaPorEntregar.innerHTML = '';
            tablaEntregado.innerHTML = '';

            let hayPorEntregar = false;
            let hayEntregado = false;

            porEntregar.forEach(p => {
                const estado = p.estado ? p.estado.toLowerCase().trim() : '';
                const fila = document.createElement('tr');

                
                if (estado === 'listo' || estado === 'por entregar') {
                    hayPorEntregar = true;
                    fila.innerHTML = `
                        <td class="fs-4">${p.platillo} <br><small class="text-muted">Cliente: ${p.cliente || 'N/A'} (${p.cantidad})</small></td>
                        <td class="fs-4">Mesa ${p.mesa}</td>
                        <td>
                            <button class="btn btn-success btn-sm btn-entregar fs-5" data-id="${p.id}">Entregado</button>
                        </td>
                    `;
                    tablaPorEntregar.appendChild(fila);
                } 
                
                else if (estado === 'por entregar') {
                    hayEntregado = true;
                    fila.innerHTML = `
                        <td class="fs-4">${p.platillo} <br><small class="text-muted">Cliente: ${p.cliente || 'N/A'} (${p.cantidad})</small></td>
                        <td class="fs-4">Mesa ${p.mesa}</td>
                        <td><span class="badge bg-secondary fs-6">Completado</span></td>
                    `;
                    tablaPorEntregar.appendChild(fila);
                }
            });

            entregado.forEach(p => {
                const estado = p.estado ? p.estado.toLowerCase().trim() : '';
                const fila = document.createElement('tr');

               
                if (estado === 'listo' || estado === 'entregado') {
                    hayEntregado  = true;
                    fila.innerHTML = `
                        <td class="fs-4">${p.platillo} <br><small class="text-muted">Cliente: ${p.cliente || 'N/A'} (${p.cantidad})</small></td>
                        <td class="fs-4">Mesa ${p.mesa}</td>
                        <td>
                            <button class="btn btn-success btn-sm btn-entregar fs-5" data-id="${p.id}">Entregado</button>
                        </td>
                    `;
                    tablaEntregado.appendChild(fila);
                } 
                
                else if (estado === 'por entregar') {
                    hayEntregado = true;
                    fila.innerHTML = `
                        <td class="fs-4">${p.platillo} <br><small class="text-muted">Cliente: ${p.cliente || 'N/A'} (${p.cantidad})</small></td>
                        <td class="fs-4">Mesa ${p.mesa}</td>
                        <td><span class="badge bg-secondary fs-6">Completado</span></td>
                    `;
                    tablaPorEntregar.appendChild(fila);
                }
            });

            if (!hayPorEntregar) {
                tablaPorEntregar.innerHTML = `<tr><td colspan="3" class="text-center text-muted fs-4">No hay pedidos listos para entregar.</td></tr>`;
            }
            if (!hayEntregado) {
                tablaEntregado.innerHTML = `<tr><td colspan="3" class="text-center text-muted fs-4">No hay historial de entregados recientes.</td></tr>`;
            }

            agregarEventosBotonesMesero();

        } catch (error) {
            console.error('Error:', error);
            tablaPorEntregar.innerHTML = `<tr><td colspan="3" class="text-center text-danger fs-4">Error al conectar con el servidor.</td></tr>`;
            tablaEntregado.innerHTML = `<tr><td colspan="3" class="text-center text-danger fs-4">Error al conectar con el servidor.</td></tr>`;
        }
    }

    function agregarEventosBotonesMesero() {
        document.querySelectorAll('.btn-entregar').forEach(boton => {
            boton.addEventListener('click', async (e) => {
                const id = e.target.getAttribute('data-id');
                try {
                   
                    const respuesta = await fetch('http://localhost:3005/entregado', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ id: parseInt(id) })
                    });

                    if (respuesta.ok) {
                        cargarPedidosMesero();
                    } else {
                        alert('No se pudo actualizar el estado a entregado.');
                    }
                } catch (err) {
                    console.error('Error de red:', err);
                }
            });
        });
    }

    cargarPedidosMesero();
});