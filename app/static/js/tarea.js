const formulario = document.getElementById("tarea");
const campoTitulo = document.getElementById("title");
const contador= document.getElementById("contador");
const vistaPrevia =document.getElementById("vista-previa");
const maximo = 120;
function actualizarContador() {
    const largo= campoTitulo.value.length;
    contador.textContent= `${largo}/${maximo}`;
    contador.classList.toggle("contador-pasado", largo > maximo);
    vistaPrevia.textContent=campoTitulo.value;
}
actualizarContador();
campoTitulo.addEventListener("input", actualizarContador);
function limpiarErrores(){
    for (const campo of formulario.querySelectorAll(".is-invalid")){
        campo.classList.remove("is-invalid");
    }
    for (const aviso of formulario.querySelectorAll(".invalid-feedback")){
        aviso.remove();
    }
}
function mostrarError(campo, mensaje) {
    campo.classList.add("is-invalid");
    const aviso =document.createElement("div");
    aviso.classList.add("invalid-feedback");
    aviso.textContent = mensaje;
    campo.parentElement.appendChild(aviso);
}
formulario.addEventListener("submit", (evento)=>{
    limpiarErrores();
    const titulo = campoTitulo.value.trim();
    if (titulo === ""){
        mostrarError(campoTitulo, "Escribe un título: solo con espacios no vale");
        evento.preventDefault();
    } else if (titulo.length > maximo){
        mostrarEror(campoTitulo, `El título no puede pasar de ${maximo} caracteres`);
        evento.preventDefault();
    }
});
