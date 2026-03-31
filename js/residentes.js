// js/residentes.js

document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("tablaResidentes")) return;

    cargarResidentes();
    document.getElementById("formResidente").addEventListener("submit", guardarResidente);
    document.getElementById("buscarResidente").addEventListener("input", cargarResidentes);
});

function obtenerResidentes() {
    return JSON.parse(localStorage.getItem("sgcr_residentes") || "[]");
}

function guardarListaResidentes(lista) {
    localStorage.setItem("sgcr_residentes", JSON.stringify(lista));
}

function cargarResidentes() {
    const lista = obtenerResidentes();
    const filtro = document.getElementById("buscarResidente").value.toLowerCase();
    const tbody = document.getElementById("tablaResidentes");

    tbody.innerHTML = "";

    lista
        .filter(r => r.nombre.toLowerCase().includes(filtro) || r.apartamento.toLowerCase().includes(filtro))
        .forEach(r => {
            tbody.innerHTML += `
            <tr>
              <td>${r.nombre}</td>
              <td>${r.documento}</td>
              <td>${r.apartamento}</td>
              <td>${r.telefono || "-"}</td>
              <td>${r.correo || "-"}</td>
              <td class="text-center">
                <button class="btn btn-sm btn-warning" onclick="editarResidente('${r.id}')">
                  <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="eliminarResidente('${r.id}')">
                  <i class="bi bi-trash"></i>
                </button>
              </td>
            </tr>`;
        });
}

function guardarResidente(e) {
    e.preventDefault();

    const id = document.getElementById("residenteId").value;
    const nuevo = {
        id: id || crypto.randomUUID(),
        nombre: document.getElementById("nombre").value,
        documento: document.getElementById("documento").value,
        apartamento: document.getElementById("apartamento").value,
        telefono: document.getElementById("telefono").value,
        correo: document.getElementById("correo").value
    };

    let lista = obtenerResidentes();

    if (id) {
        lista = lista.map(r => r.id === id ? nuevo : r);
    } else {
        lista.push(nuevo);
    }

    guardarListaResidentes(lista);

    bootstrap.Modal.getInstance(document.getElementById("modalResidente")).hide();

    cargarResidentes();
    document.getElementById("formResidente").reset();
}

function editarResidente(id) {
    const r = obtenerResidentes().find(x => x.id === id);
    if (!r) return;

    document.getElementById("residenteId").value = r.id;
    document.getElementById("nombre").value = r.nombre;
    document.getElementById("documento").value = r.documento;
    document.getElementById("apartamento").value = r.apartamento;
    document.getElementById("telefono").value = r.telefono;
    document.getElementById("correo").value = r.correo;

    new bootstrap.Modal(document.getElementById("modalResidente")).show();
}

function eliminarResidente(id) {
    if (!confirm("¿Eliminar residente?")) return;

    let lista = obtenerResidentes().filter(r => r.id !== id);
    guardarListaResidentes(lista);
    cargarResidentes();
}
