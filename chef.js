document.addEventListener('DOMContentLoaded', () => {
    const tablaPorPreparar = document.querySelector('#PorPreparar tbody');
    const tablaPreparando = document.querySelector('#Preparando tbody');

    
    const porPrepararDiv = document.getElementById("PorPreparar");
    const preparandoDiv = document.getElementById("Preparando");
    if (porPrepararDiv) porPrepararDiv.style.display = "block";
    if (preparandoDiv) preparandoDiv.style.display = "block";

    async function cargarPedidosChef() {
        try {
            console.log("Intentando conectar con el servidor...");
            const respuesta = await fetch('http://localhost:3005/chef');
            
            console.log("Respuesta recibida del servidor:", respuesta);
            if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);
            
            let data = await respuesta.json();
            console.log("Datos obtenidos:", data);
            
            
            const porPreparar = data.data.porPreparar;
            const preparando = data.data.preparando;
            console.log("por preparar: ",porPreparar);
            console.log("preparando: ",preparando);

            tablaPorPreparar.innerHTML = '';
            tablaPreparando.innerHTML = '';

            let hayPorPreparar = false;
            let hayPreparando = false;

            porPreparar.forEach(p => {
                const estado = p.estado ? p.estado.toLowerCase().trim() : '';
                const fila = document.createElement('tr');

                
                if (estado === 'preparar' || estado === 'por preparar') {
                    hayPorPreparar = true;
                    fila.innerHTML = `
                        <td class="fs-4">${p.platillo} <br><small class="text-muted">Cliente: ${p.cliente || 'N/A'} (${p.cantidad})</small><br><small class="text-danger">Obs: ${p.observaciones || 'Ninguna'}</small></td>
                        <td class="fs-4">Mesa ${p.mesa}</td>
                        <td>
                            <button class="btn btn-warning btn-sm btn-preparando fs-5" data-id="${p.id}">Preparando</button>
                        </td>
                    `;
                    tablaPorPreparar.appendChild(fila);
                } 
                
                else if (estado === 'preparando') {
                    hayPreparando = true;
                    fila.innerHTML = `
                        <td class="fs-4">${p.platillo} <br><small class="text-muted">Cliente: ${p.cliente || 'N/A'} (${p.cantidad})</small><br><small class="text-danger">Obs: ${p.observaciones || 'Ninguna'}</small></td>
                        <td class="fs-4">Mesa ${p.mesa}</td>
                        <td>
                            <button class="btn btn-success btn-sm btn-listo fs-5" data-id="${p.id}">Listo</button>
                        </td>
                    `;
                    tablaPreparando.appendChild(fila);
                }
            });
            preparando.forEach(p => {
                const estado = p.estado ? p.estado.toLowerCase().trim() : '';
                const fila = document.createElement('tr');

                
                if (estado === 'preparando' || estado === 'preparando') {
                    hayPreparando= true;
                    fila.innerHTML = `
                        <td class="fs-4">${p.platillo} <br><small class="text-muted">Cliente: ${p.cliente || 'N/A'} (${p.cantidad})</small><br><small class="text-danger">Obs: ${p.observaciones || 'Ninguna'}</small></td>
                        <td class="fs-4">Mesa ${p.mesa}</td>
                        <td>
                            <button class="btn btn-warning btn-sm btn-preparando fs-5" data-id="${p.id}">Preparando</button>
                        </td>
                    `;
                    tablaPreparando.appendChild(fila);
                } 
                
                else if (estado === 'preparando') {
                    hayPreparando = true;
                    fila.innerHTML = `
                        <td class="fs-4">${p.platillo} <br><small class="text-muted">Cliente: ${p.cliente || 'N/A'} (${p.cantidad})</small><br><small class="text-danger">Obs: ${p.observaciones || 'Ninguna'}</small></td>
                        <td class="fs-4">Mesa ${p.mesa}</td>
                        <td>
                            <button class="btn btn-success btn-sm btn-listo fs-5" data-id="${p.id}">Listo</button>
                        </td>
                    `;
                    tablaPreparando.appendChild(fila);
                }
            });

            if (!hayPorPreparar) {
                tablaPorPreparar.innerHTML = `<tr><td colspan="3" class="text-center text-muted fs-4">No hay pedidos por preparar.</td></tr>`;
            }
            if (!hayPreparando) {
                tablaPreparando.innerHTML = `<tr><td colspan="3" class="text-center text-muted fs-4">No hay pedidos en preparación.</td></tr>`;
            }

            agregarEventosBotonesChef();

        } catch (error) {
            console.error('DETALLE DEL ERROR:', error);
            tablaPorPreparar.innerHTML = `<tr><td colspan="3" class="text-center text-danger fs-4">Error al conectar con el servidor.</td></tr>`;
            tablaPreparando.innerHTML = `<tr><td colspan="3" class="text-center text-danger fs-4">Error al conectar con el servidor.</td></tr>`;
        }
    }

    function agregarEventosBotonesChef() {
       
        document.querySelectorAll('.btn-preparando').forEach(boton => {
            boton.addEventListener('click', async (e) => {
                const id = e.target.getAttribute('data-id');
                try {
                    const respuesta = await fetch('http://localhost:3005/preparando', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ id: parseInt(id) })
                    });

                    if (respuesta.ok) {
                        cargarPedidosChef();
                    } else {
                        alert('No se pudo actualizar el estado.');
                    }
                } catch (err) {
                    console.error('Error de red:', err);
                }
            });
        });

        
        document.querySelectorAll('.btn-listo').forEach(boton => {
            boton.addEventListener('click', async (e) => {
                const id = e.target.getAttribute('data-id');
                try {
                    const respuesta = await fetch('http://localhost:3005/listo', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ id: parseInt(id) })
                    });

                    if (respuesta.ok) {
                        cargarPedidosChef();
                    } else {
                        alert('No se pudo actualizar el estado.');
                    }
                } catch (err) {
                    console.error('Error de red:', err);
                }
            });
        });
    }

    cargarPedidosChef();
});