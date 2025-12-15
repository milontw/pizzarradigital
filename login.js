alert("login.js bien cargado");

function ingresar() {
  const usuario = document.getElementById("usuario").value.toLowerCase();

  if (usuario === "admin") {
    window.location.href = "admin.html";
  } else if (usuario === "secretaria") {
    window.location.href = "secretaria.html";
  } else if (usuario === "preceptor") {
    window.location.href = "preceptor.html";
  } else {
    alert("Usuario no reconocido");
  }
}
