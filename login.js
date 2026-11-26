const formulario = document.getElementById("formulario");
const correo = document.getElementById("correo");
const contrasena = document.getElementById("contrasena");
const mensaje = document.getElementById("mensaje");
formulario.addEventListener("submit",function(event) {
    event.preventDefault()
    const email = correo.value;
    const clave = contrasena.value;
    if (email ==="" || clave === "") {
        mensaje.textContent = "Completa el correo y la contraseña.";
        return;
    }
    if (clave.length < 8) {
        mensaje.textContent = "La contraseña debe tener al menos 8 caracteres.";
        return;
    }
    if (
        email ===
        "dulcemel@gmail.com" && 
            clave === "Dulcemel2026"
    ){
        window.location.href = "calculadora.html";
    } else {
        mensaje.textContent = "Correo o contraseña incorrectos.";
    }
})