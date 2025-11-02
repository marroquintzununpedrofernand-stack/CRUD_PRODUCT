// script.js - FUNCIONA AL 100%
const token = localStorage.getItem("token");
let productos = [];

// Verificar sesión
if (!token) {
  alert("Inicia sesión primero");
  window.location.href = "login.html";
}

// DOM listo
document.addEventListener("DOMContentLoaded", () => {
  cargarProductos();

  // Cerrar sesión
  document.getElementById("logoutBtn").onclick = () => {
    localStorage.removeItem("token");
    alert("Sesión cerrada");
    window.location.href = "login.html";
  };

  // Agregar
  document.getElementById("productoForm").onsubmit = async (e) => {
    e.preventDefault();
    const data = {
      nombre: document.getElementById("nombre").value,
      categoria: document.getElementById("categoria").value,
      marca: document.getElementById("marca").value,
      precio: document.getElementById("precio").value,
      stock: document.getElementById("stock").value || 0,
      descripcion: document.getElementById("descripcion").value
    };

    await fetch("http://localhost:5000/api/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
      body: JSON.stringify(data)
    });
    e.target.reset();
    cargarProductos();
  };

  // Búsqueda
  document.getElementById("buscar").oninput = filtrar;
  document.getElementById("filtroCategoria").onchange = filtrar;
  document.getElementById("limpiarFiltros").onclick = () => {
    document.getElementById("buscar").value = "";
    document.getElementById("filtroCategoria").value = "";
    filtrar();
  };

  // Editar
  document.getElementById("editForm").onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById("editId").value;
    const data = {
      nombre: document.getElementById("editNombre").value,
      categoria: document.getElementById("editCategoria").value,
      marca: document.getElementById("editMarca").value,
      precio: document.getElementById("editPrecio").value,
      stock: document.getElementById("editStock").value || 0,
      descripcion: document.getElementById("editDescripcion").value
    };

    await fetch(`http://localhost:5000/api/productos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
      body: JSON.stringify(data)
    });
    bootstrap.Modal.getInstance(document.getElementById("editModal")).hide();
    cargarProductos();
  };
});

// Cargar productos
async function cargarProductos() {
  const res = await fetch("http://localhost:5000/api/productos", {
    headers: { "Authorization": `Bearer ${token}` }
  });
  productos = await res.json();
  filtrar();
  llenarFiltros();
}

// Tabla
function renderizarTabla(lista) {
  const tbody = document.getElementById("tablaProductos");
  tbody.innerHTML = "";
  lista.forEach(p => {
    tbody.innerHTML += `
      <tr>
        <td class="ps-4 small text-muted">${p.id}</td>
        <td class="fw-medium">${p.nombre}</td>
        <td><span class="badge bg-success-subtle text-success">${p.categoria}</span></td>
        <td><span class="badge bg-light text-dark">${p.marca}</span></td>
        <td class="text-success fw-semibold">Q${parseFloat(p.precio).toFixed(2)}</td>
        <td><span class="badge ${p.stock > 0 ? 'bg-success text-white' : 'bg-danger text-white'}">${p.stock}</span></td>
        <td class="text-muted small" title="${p.descripcion || ''}">${(p.descripcion || '').substring(0,40)}${(p.descripcion || '').length > 40 ? '...' : ''}</td>
        <td class="text-end pe-4">
          <button class="btn btn-outline-success btn-sm me-1" onclick="abrirEditar(${p.id})">
            <i class="bi bi-pencil"></i>
          </button>
          <button class="btn btn-outline-danger btn-sm" onclick="eliminar(${p.id})">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>`;
  });
}

// Filtros
function llenarFiltros() {
  const cats = [...new Set(productos.map(p => p.categoria))].sort();
  const select = document.getElementById("filtroCategoria");
  select.innerHTML = '<option value="">Todas</option>';
  cats.forEach(c => select.innerHTML += `<option>${c}</option>`);
}

function filtrar() {
  const texto = document.getElementById("buscar").value.toLowerCase();
  const cat = document.getElementById("filtroCategoria").value;
  const filtrados = productos.filter(p =>
    (p.nombre.toLowerCase().includes(texto) || 
     p.marca.toLowerCase().includes(texto) || 
     (p.descripcion && p.descripcion.toLowerCase().includes(texto))) &&
    (!cat || p.categoria === cat)
  );
  renderizarTabla(filtrados);
}

// Editar
function abrirEditar(id) {
  const p = productos.find(x => x.id === id);
  document.getElementById("editId").value = p.id;
  document.getElementById("editNombre").value = p.nombre;
  document.getElementById("editCategoria").value = p.categoria;
  document.getElementById("editMarca").value = p.marca;
  document.getElementById("editPrecio").value = p.precio;
  document.getElementById("editStock").value = p.stock || 0;
  document.getElementById("editDescripcion").value = p.descripcion || "";
  new bootstrap.Modal(document.getElementById("editModal")).show();
}

// Eliminar
async function eliminar(id) {
  if (confirm("¿Eliminar?")) {
    await fetch(`http://localhost:5000/api/productos/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    });
    cargarProductos();
  }
}