// js/zonas.js
document.addEventListener('DOMContentLoaded', () => {
  // si queremos marcar zonas reservadas hoy, leemos las reservas
  const zonasCards = document.querySelectorAll('.card');
  const reservas = getData('sgcr_reservas') || [];
  const hoy = new Date().toISOString().slice(0,10);

  zonasCards.forEach(card => {
    const title = card.querySelector('.card-body h5');
    if(!title) return;
    const zona = title.textContent.trim();
    const existe = reservas.some(r => r.zona === zona && r.fecha === hoy && r.estado !== 'Cancelada');
    if(existe){
      const small = card.querySelector('.card-body small');
      if(small) small.textContent = 'Reservada hoy';
      card.classList.add('border-danger');
    }
  });
});
