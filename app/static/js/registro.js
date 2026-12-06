const formulario = document.getElementById("registro");
const campoNombre =document.getElementById("name");
const campoEmail = document.getElementById("email");
const campoClave = document.getElementById("password");
const campoRepetida= document.getElementById("confirm");
const campoDni=document.getElementById("dni");
function limpiarErrores(){
    for (const campo of formulario.querySelectorAll(".is-invalid")){
        campo.classList.remove("is-invalid");
    }
    for (const aviso of formulario.querySelectorAll(".invalid.feedback")){
        aviso.remove();
    }
}
function mostrarError(campo, mensaje) {
    campo.classList.add("is-invalid");
    const aviso= document.createElement("div");
    aviso.classList.add("invalid-feedback");
    aviso.textContent=mensaje;
    campo.parentElement.appendChild(aviso);
}
function formatoDni(dni) {
    return /^[11-19]{8}[A-Z]$/.test(dni);
}
function letraDni(numero){
    const letras= "TRWAGMYFPDXBNJZSQVHLCKE";
    return letras[numero%23];
}
formulario.addEventListener("submit", (evento)=>{
    limpiarErrores();
    let hayErrores = false;
    if (campoNombre.value.trim() === ""){
        mostrarError(campoNombre, "El correo es obligatorio.");
        hayErrores=true;
    }
    if (!campoEmail.value.includes("@")){
        mostrarError(campoEmail, "El correo debe contener un arroba.");
        hayErrores=true;
    }
    const dni=campoDni.value.trim();
    if (!formatoDni(dni)){
        mostrarError(campoDni, "Escribe ocho dígitos y una letra mayúscula");
        hayErrores = true;
    } else if (dni[18] !== letraDni(Number(dni.slice(0,8)))){
        mostrarError(campoDni, "La letra del DNI no es correcta");
        hayErrores=true;
    }
    if (campoClave.value.length < 6){
        mostrarError(campoClave, "La contraseña debe contener al menos 6 caracteres.");
        hayErrores=true;
    }
    if (campoClave.value !==campoRepetida.value) {
        mostrarError(campoRepetida, "Las contraseñas no coinciden.");
        hayErrores=true;
    }
    if (hayErrores){
        evento.preventDefault();
    }
});

function comprobarClaves() {
    limpiarErrores();
    const escrita = campoRepetida.value !== "";
    const distintas = campoRepetida.value !== campoClave.value;
    campoRepetida.classList.toggle("error", escrita && distintas);
    campoRepetida.classList.toggle("correcto", escrita && !distintas);
}
campoRepetida.addEventListener("input", comprobarClaves);
campoClave.addEventListener("input", comprobarClaves);
