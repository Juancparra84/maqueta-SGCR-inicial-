// js/pagos.js
document.addEventListener('DOMContentLoaded', () => {
  if(!document.getElementById('formPago')) return;

  renderPagos();
  document.getElementById('formPago').addEventListener('submit', (e) => {
    e.preventDefault();
    const apto = document.getElementById('pApartamento').value.trim();
    const concepto = document.getElementById('pConcepto').value.trim();
    const valor = parseFloat(document.getElementById('pValor').value) || 0;

    const pagos = getData('sgcr_pagos') || [];
    pagos.push({ id: crypto.randomUUID(), apto, concepto, valor, fecha: new Date().toLocaleDateString() });
    setData('sgcr_pagos', pagos);

    document.getElementById('formPago').reset();
    renderPagos();
  });
});

function renderPagos(){
  const tbody = document.getElementById('tablaPagos');
  if(!tbody) return;
  const pagos = getData('sgcr_pagos') || [];
  tbody.innerHTML = '';
  pagos.slice().reverse().forEach(p => {
    tbody.innerHTML += `<tr><td>${p.apto}</td><td>${p.concepto}</td><td>${Number(p.valor).toFixed(0)}</td><td>${p.fecha}</td></tr>`;
  });
}
