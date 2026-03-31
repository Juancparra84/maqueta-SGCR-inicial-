// js/reservas.js
document.addEventListener('DOMContentLoaded', () => {
  if(!document.getElementById('tablaReservas')) return;
  renderReservas();
  document.getElementById('formReserva').addEventListener('submit', crearReserva);
});

function renderReservas(){
  const tbody = document.getElementById('tablaReservas');
  const arr = getData('sgcr_reservas') || [];
  tbody.innerHTML = '';
  arr.slice().reverse().forEach(r => {
    tbody.innerHTML += `<tr>
      <td>${r.zona}</td><td>${r.fecha}</td><td>${r.hora}</td><td>${r.solicitante}</td><td>${r.estado}</td>
      <td class="text-center">
        ${r.estado === 'Pendiente' ? `<button class="btn btn-sm btn-success me-1" onclick="cambiarEstadoReserva('${r.id}','Confirmada')">Confirmar</button><button class="btn btn-sm btn-danger" onclick="cambiarEstadoReserva('${r.id}','Cancelada')">Cancelar</button>` : ''}
      </td>
    </tr>`;
  });
}

function crearReserva(e){
  e.preventDefault();
  const zona = document.getElementById('rZona').value;
  const fecha = document.getElementById('rFecha').value;
  const hora = document.getElementById('rHora').value;
  const solicitante = document.getElementById('rSolicitante').value || 'Solicitante no informado';

  const arr = getData('sgcr_reservas') || [];
  arr.push({ id: crypto.randomUUID(), zona, fecha, hora, solicitante, estado:'Pendiente' });
  setData('sgcr_reservas', arr);

  bootstrap.Modal.getInstance(document.getElementById('modalReserva')).hide();
  document.getElementById('formReserva').reset();
  alert('Solicitud enviada (simulada).');
  renderReservas();
}

function cambiarEstadoReserva(id, estado){
  const arr = getData('sgcr_reservas') || [];
  const idx = arr.findIndex(x => x.id === id);
  if(idx >= 0){ arr[idx].estado = estado; setData('sgcr_reservas', arr); renderReservas(); }
}
