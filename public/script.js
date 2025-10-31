// script.js

// Verificar si existe token
const token = localStorage.getItem("token");

if (!token) {
  alert("Tu sesión expiró. Inicia sesión nuevamente.");
  localStorage.removeItem("token");
  window.location.href = "login.html";
} else {
  console.log("Sesión activa. Token:", token);
}

// Cerrar sesión (botón opcional)
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    alert("Sesión cerrada correctamente.");
    window.location.href = "login.html";
  });
}
