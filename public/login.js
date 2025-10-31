// login.js
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value;
  const password = document.getElementById("password").value;
  const mensaje = document.getElementById("mensaje");

  try {
    const res = await fetch("http://localhost:5000/api/usuarios/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario, password })
    });

    const data = await res.json();

    if (res.ok) {
      //  Guardar token en localStorage
      localStorage.setItem("token", data.token);
      alert("Inicio de sesión exitoso ");
      window.location.href = "index.html"; 
    } else {
      mensaje.textContent = data.error || "Usuario o contraseña incorrectos";
      mensaje.style.color = "red";
    }
  } catch (err) {
    console.error("Error en el login:", err);
    mensaje.textContent = "Error en el servidor";
    mensaje.style.color = "red";
  }
});


