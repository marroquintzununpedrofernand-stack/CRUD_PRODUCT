// script.js
const token = localStorage.getItem("token");
let productos = [];

if (!token) {
  alert("Tu sesión expiró. Inicia sesión nuevamente.");
  localStorage.removeItem("token");
  window.location.href = "login.html";
} else {
  console.log("Sesión activa. Token:", token);
}

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    alert("Sesión cerrada correctamente.");
    window.location.href = "login.html";
  });
}

// ====== AGREGAR PRODUCTO ======
const formProducto = document.getElementById("productoForm");
if (formProducto) {
  formProducto.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const categoria = document.getElementById("categoria").value;
    const marca = document.getElementById("marca").value;
    const precio = document.getElementById("precio").value;
    const stock = document.getElementById("stock").value || 0;

    try {
      const res = await fetch("http://localhost:5000/api/productos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ nombre, categoria, marca, precio, stock })
      });

      if (res.ok) {
        alert("Producto agregado");
        formProducto.reset();
        cargarProductos();
      } else {
        const data = await res.json();
        alert(data.error || "Error al agregar");
      }
    } catch (err) {
      alert("Error de conexión");
    }
  });
}

// ====== CARGAR PRODUCTOS ======
async function cargarProductos() {
  try {
    const res = await fetch("http://localhost:5000/api/productos", {
      headers: { "Authorization": `Bearer ${token}` }
    });
    productos = await res.json();

    const tbody = document.getElementById("tablaProductos");
    tbody.innerHTML = "";

    productos.forEach(p => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${p.id}</td>
        <td>${p.nombre}</td>
        <td>${p.categoria}</td>
        <td>${p.marca}</td>
        <td>$${p.precio}</td>
        <td>${p.stock || 0}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editarProducto(${p.id})">
            Editar
          </button>
          <button class="btn btn-danger btn-sm" onclick="eliminarProducto(${p.id})">
            Eliminar
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
  }
}

// ====== EDITAR PRODUCTO ======
function abrirModal(producto) {
  document.getElementById("editId").value = producto.id;
  document.getElementById("editNombre").value = producto.nombre;
  document.getElementById("editCategoria").value = producto.categoria;
  document.getElementById("editMarca").value = producto.marca;
  document.getElementById("editPrecio").value = producto.precio;
  document.getElementById("editStock").value = producto.stock || 0;

  const modal = new bootstrap.Modal(document.getElementById('editModal'));
  modal.show();
}

function cerrarModal() {
  const modal = bootstrap.Modal.getInstance(document.getElementById('editModal'));
  if (modal) modal.hide();
}

document.getElementById("editForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("editId").value;
  const nombre = document.getElementById("editNombre").value;
  const categoria = document.getElementById("editCategoria").value;
  const marca = document.getElementById("editMarca").value;
  const precio = document.getElementById("editPrecio").value;
  const stock = document.getElementById("editStock").value || 0;

  try {
    const res = await fetch(`http://localhost:5000/api/productos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ nombre, categoria, marca, precio, stock })
    });

    if (res.ok) {
      alert("Producto actualizado");
      cerrarModal();
      cargarProductos();
    } else {
      const data = await res.json();
      alert(data.error || "Error al actualizar");
    }
  } catch (err) {
    alert("Error de conexión");
  }
});

window.editarProducto = function(id) {
  const producto = productos.find(p => p.id === id);
  if (producto) abrirModal(producto);
};

window.eliminarProducto = async function(id) {
  if (!confirm("¿Eliminar este producto?")) return;
  try {
    await fetch(`http://localhost:5000/api/productos/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    });
    cargarProductos();
  } catch (err) {
    alert("Error al eliminar");
  }
};

// Cargar al inicio
document.addEventListener("DOMContentLoaded", cargarProductos);