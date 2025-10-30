document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const correo = document.getElementById("correo").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:3000/api/usuarios/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", JSON.stringify(data.usuario));
      alert("Inicio de sesión exitoso ");
      window.location.href = "index.html";
    } else {
      document.getElementById("mensaje").textContent = data.error;
    }
  } catch (error) {
    document.getElementById("mensaje").textContent = "Error al conectar con el servidor";
  }
});
