const formulario =document.getElementById("entrar");
const campoEmail =document.getElementById("email");
const campoClave =document.getElementById("password");

formulario.addEventListener("submit", (evento)=>{
    limpiarErrores(formulario);
    let hayErrores=false;
    if (!campoEmail.value.includes("@")){
        mostrarError(campoEmail, "El correo debe contener un arroba");
        hayErrores=true;
    }
    if (campoClave.value ===""){
        mostrarEror(campoClave, "La contraseña es obligatoria");
        hayErrores=true;
    }
    if (hayErrores){
        evento.preventDefault();
    }
});
