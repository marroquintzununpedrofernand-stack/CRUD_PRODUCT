// Verificar token
const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "login.html";
}

// Cerrar sesión
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
  window.location.href = "login.html";
});

const API_URL = "http://localhost:3000/api/productos";

// Cargar productos
async function cargarProductos() {
  const res = await fetch(API_URL, { headers: { Authorization: `Bearer ${token}` } });
  const productos = await res.json();

  const tabla = document.getElementById("tablaProductos");
  tabla.innerHTML = "";
  productos.forEach((p) => {
    tabla.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.nombre}</td>
        <td>${p.categoria}</td>
        <td>${p.marca}</td>
        <td>${p.precio}</td>
        <td>
          <button onclick="eliminarProducto(${p.id})"></button>
        </td>
      </tr>
    `;
  });
}

// Agregar producto
document.getElementById("productoForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevo = {
    nombre: document.getElementById("nombre").value,
    categoria: document.getElementById("categoria").value,
    marca: document.getElementById("marca").value,
    precio: document.getElementById("precio").value,
  };

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(nuevo),
  });

  e.target.reset();
  cargarProductos();
});

// Eliminar producto
async function eliminarProducto(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  cargarProductos();
}

cargarProductos();
