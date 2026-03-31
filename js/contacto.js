// js/contacto.js
document.addEventListener('DOMContentLoaded', () => {
  if(!document.getElementById('formContacto')) return;
  document.getElementById('formContacto').addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('cNombre').value.trim();
    const correo = document.getElementById('cCorreo').value.trim();
    const asunto = document.getElementById('cAsunto').value.trim();
    const mensaje = document.getElementById('cMensaje').value.trim();

    // guardado simulado (para evidencia)
    const inbox = getData('sgcr_contactos') || [];
    inbox.push({ id: crypto.randomUUID(), nombre, correo, asunto, mensaje, fecha: new Date().toLocaleString() });
    setData('sgcr_contactos', inbox);

    alert('Mensaje enviado (simulado). Gracias, ' + nombre + '.');
    document.getElementById('formContacto').reset();
  });
});
