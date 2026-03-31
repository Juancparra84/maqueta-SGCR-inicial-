// js/main.js - utilidades globales y datos simulados

document.addEventListener("DOMContentLoaded", () => {
  inicializarDatosDemo();   // carga datos si no existen
  renderLogout();

  const requireAuthPages = [
    "residentes.html",
    "pagos.html",
    "reservas.html",
    "zonas.html"
  ];

  const path = window.location.pathname.split("/").pop();

  if (requireAuthPages.includes(path) && !sessionActiva()) {
    window.location.href = "login.html";
  }
});

/* =======================================================
   SESIÓN
======================================================= */

function sessionActiva() {
  return !!localStorage.getItem("sgcr_session");
}

function iniciarSesion(usuario) {
  localStorage.setItem("sgcr_session", JSON.stringify(usuario));
  renderLogout();
}

function cerrarSesion() {
  localStorage.removeItem("sgcr_session");
  window.location.href = "login.html";
}

function getUsuarioSesion() {
  const s = localStorage.getItem("sgcr_session");
  return s ? JSON.parse(s) : null;
}

function renderLogout() {
  const nav = document.querySelector(".navbar-nav");
  if (!nav) return;

  const existing = document.getElementById("nav-session");
  if (existing) existing.remove();

  const li = document.createElement("li");
  li.className = "nav-item dropdown ms-3";
  li.id = "nav-session";

  if (sessionActiva()) {
    const u = getUsuarioSesion();
    li.innerHTML = `
      <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
        ${u.nombre || u.email}
      </a>
      <ul class="dropdown-menu dropdown-menu-end">
        <li><a class="dropdown-item" href="index.html">Inicio</a></li>
        <li><hr class="dropdown-divider"></li>
        <li><button class="dropdown-item text-danger" id="btnCerrarSesion">Cerrar sesión</button></li>
      </ul>
    `;
    nav.appendChild(li);
    document.getElementById("btnCerrarSesion").addEventListener("click", cerrarSesion);
  } else {
    li.innerHTML = `<a class="nav-link" href="login.html">Iniciar sesión</a>`;
    nav.appendChild(li);
  }
}

/* =======================================================
   LOCALSTORAGE HELPERS
======================================================= */

function getData(key) {
  return JSON.parse(localStorage.getItem(key) || "[]");
}

function setData(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

/* =======================================================
   DATOS DE DEMO (SOLO SI NO EXISTEN)
======================================================= */

function inicializarDatosDemo() {
  // 1. Usuarios demo
  if (!localStorage.getItem("sgcr_users")) {
    const usuarios = [
      { email: "admin@sgcr.com", password: "admin123", nombre: "Administrador" }
    ];
    setData("sgcr_users", usuarios);
  }

  // 2. Residentes demo
  if (!localStorage.getItem("sgcr_residentes")) {
    const residentes = [
      { id: crypto.randomUUID(), nombre: "Carlos Pérez", documento: "1032456789", apartamento: "T2-301", telefono: "3004567890", correo: "carlos@example.com" },
      { id: crypto.randomUUID(), nombre: "Ana Gómez", documento: "1005678901", apartamento: "T1-204", telefono: "3159876543", correo: "ana@example.com" },
      { id: crypto.randomUUID(), nombre: "Luis Rodríguez", documento: "1023456790", apartamento: "T3-110", telefono: "3208765432", correo: "luis@example.com" }
    ];
    setData("sgcr_residentes", residentes);
  }

  // 3. Pagos demo
  if (!localStorage.getItem("sgcr_pagos")) {
    const pagos = [
      { id: crypto.randomUUID(), apto: "T2-301", concepto: "Administración Enero", valor: 125000, fecha: "2025-01-05" },
      { id: crypto.randomUUID(), apto: "T1-204", concepto: "Parqueadero Enero", valor: 45000, fecha: "2025-01-06" },
      { id: crypto.randomUUID(), apto: "T3-110", concepto: "Administración Enero", valor: 125000, fecha: "2025-01-07" }
    ];
    setData("sgcr_pagos", pagos);
  }

  // 4. Reservas demo
  if (!localStorage.getItem("sgcr_reservas")) {
    const reservas = [
      { id: crypto.randomUUID(), zona: "Salón Social", fecha: "2025-01-12", hora: "18:00", solicitante: "T2-301", estado: "Confirmada" },
      { id: crypto.randomUUID(), zona: "Gimnasio", fecha: "2025-01-13", hora: "07:00", solicitante: "T1-204", estado: "Pendiente" },
      { id: crypto.randomUUID(), zona: "Piscina", fecha: "2025-01-14", hora: "10:00", solicitante: "T3-110", estado: "Cancelada" }
    ];
    setData("sgcr_reservas", reservas);
  }

  // 5. Mensajes de contacto demo
  if (!localStorage.getItem("sgcr_contactos")) {
    const mensajes = [
      { id: crypto.randomUUID(), nombre: "Juliana Torres", correo: "juliana@example.com", asunto: "Inquietud sobre parqueadero", mensaje: "Quisiera saber si hay disponibilidad adicional.", fecha: "2025-01-09 10:42" },
      { id: crypto.randomUUID(), nombre: "Pedro Marin", correo: "pedro@example.com", asunto: "Arreglo de ascensor", mensaje: "El ascensor de la torre 1 presenta fallas.", fecha: "2025-01-10 15:12" }
    ];
    setData("sgcr_contactos", mensajes);
  }
}
