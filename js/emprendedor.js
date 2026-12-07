const menuFormalizar = document.querySelector("#menuFormalizar")
const menuRequisitos = document.querySelector("#menuRequisitos")
const menuAyuda = document.querySelector("#menuAyuda")
const cambiarPerfil = document.querySelector("#cambiarPerfil")
const perfiles = document.querySelector("#perfiles")

/*Menu Formalizar*/

menuFormalizar.addEventListener("click", (f) => {
    f.preventDefault();
    const sectionF=document.querySelector("#formalizar");
    sectionF.scrollIntoView({behavior:"smooth"});
})

/*Menu Requisitos*/

menuRequisitos.addEventListener("click", (r) => {
    r.preventDefault();
    const sectionR=document.querySelector("#requisitos");
    sectionR.scrollIntoView({behavior:"smooth", block:"center"});
})

/*Menu Ayuda*/

menuAyuda.addEventListener("click", (a) => {
    a.preventDefault();
    const sectionA=document.querySelector("#ayuda");
    sectionA.scrollIntoView({behavior:"smooth"});
})

document.querySelector("#btnComenzar").addEventListener("click", () => {
    menuFormalizar.click();
})

/*Cambiar Perfil*/

cambiarPerfil.addEventListener("click", (e) => {
    e.preventDefault();
    perfiles.classList.toggle("oculto");
})

/*Mensajes*/

function mensaje(elemento, tipo, texto){
    elemento.className = "mensaje " + tipo;
    elemento.textContent = texto;
}

/*Pasos de formalizacion*/

const txtPaso = document.querySelector("#txtPaso")
const txtTitulo = document.querySelector("#txtTitulo")
const barra = document.querySelector("#barra")
const txtNombre = document.querySelector("#txtNombre")
const txtDni = document.querySelector("#txtDni")
const archivo = document.querySelector("#archivo")
const btnQuitar = document.querySelector("#btnQuitar")
const txtAlerta = document.querySelector("#txtAlerta")
const msjRequisitos = document.querySelector("#msjRequisitos")
const msjAvance = document.querySelector("#msjAvance")
const btnAnterior = document.querySelector("#btnAnterior")
const btnContinuar = document.querySelector("#btnContinuar")

/*Avance guardado*/
let paso = Number(localStorage.getItem("paso")) || 2
let documento = localStorage.getItem("documento") || ""
let registrado = localStorage.getItem("registrado") || ""
txtNombre.value = localStorage.getItem("nombre") ?? "Persona de ejemplo"
txtDni.value = localStorage.getItem("dni") ?? "12345678"

function datosCompletos(){
    return txtNombre.value.trim().length >= 3 && /^\d{8}$/.test(txtDni.value);
}

function guardar(){
    localStorage.setItem("paso", paso);
    localStorage.setItem("documento", documento);
    localStorage.setItem("registrado", registrado);
    localStorage.setItem("nombre", txtNombre.value);
    localStorage.setItem("dni", txtDni.value);
}

function mostrarPaso(){
    const nombres = ["Datos", "Documentos", "Revisión"];
    const titulos = ["Datos de identidad", "Requisitos y documentos", "Revisión"];

    txtPaso.textContent = "Paso " + paso + " de 3 · " + nombres[paso - 1];
    txtTitulo.textContent = titulos[paso - 1];
    barra.value = paso;

    document.querySelector("#paso1").classList.toggle("oculto", paso !== 1);
    document.querySelector("#paso2").classList.toggle("oculto", paso !== 2);
    document.querySelector("#paso3").classList.toggle("oculto", paso !== 3);

    document.querySelector("#itemDatos").textContent = datosCompletos()
        ? "[✓] Datos de identidad · Completo"
        : "[  ] Datos de identidad · Pendiente";
    document.querySelector("#itemNegocio").textContent = documento
        ? "[✓] Información del negocio · " + documento
        : "[  ] Información del negocio · Pendiente";
    btnQuitar.classList.toggle("oculto", documento === "");

    if(datosCompletos() && documento){
        txtAlerta.textContent = "✓ Requisitos completos. Puedes continuar.";
    }else{
        txtAlerta.textContent = "! Falta información para continuar.";
    }

    document.querySelector("#resumenNombre").textContent = "Nombre: " + txtNombre.value;
    document.querySelector("#resumenDni").textContent = "DNI: " + txtDni.value;
    document.querySelector("#resumenDoc").textContent = "Documento: " + documento;

    btnAnterior.disabled = paso === 1;
    btnContinuar.disabled = registrado !== "";
    if(registrado){
        btnContinuar.textContent = "Registrado";
        mensaje(msjAvance, "exito", "Solicitud registrada (simulación). Constancia " + registrado);
    }else if(paso === 3){
        btnContinuar.textContent = "Finalizar";
    }else{
        btnContinuar.textContent = "Continuar*";
    }
    guardar();
}

/*Boton Anterior*/

btnAnterior.addEventListener("click", () => {
    paso--;
    registrado = "";
    mensaje(msjRequisitos, "", "");
    mensaje(msjAvance, "", "");
    mostrarPaso();
})

/*Boton Continuar*/

btnContinuar.addEventListener("click", () => {
    mensaje(msjRequisitos, "", "");
    mensaje(msjAvance, "", "");

    if(paso === 1 && !datosCompletos()){
        mensaje(msjRequisitos, "error", "Error: escribe tu nombre y un DNI de 8 dígitos.");
    }else if(paso === 2 && (!datosCompletos() || !documento)){
        mensaje(msjAvance, "error", "Error: completa tus datos y adjunta el documento del negocio.");
    }else if(paso < 3){
        paso++;
        mostrarPaso();
    }else{
        registrado = "SC-" + Date.now().toString().slice(-6);
        mostrarPaso();
    }
})

txtNombre.addEventListener("input", () => {
    registrado = "";
    mostrarPaso();
})

txtDni.addEventListener("input", () => {
    txtDni.value = txtDni.value.replace(/\D/g, "");
    registrado = "";
    mostrarPaso();
})

/*Adjuntar documento*/

document.querySelector("#btnAdjuntar").addEventListener("click", () => {
    archivo.click();
})

archivo.addEventListener("change", () => {
    const elegido = archivo.files[0];
    if(!elegido){
        return;
    }

    if(!/\.(pdf|jpg|png)$/i.test(elegido.name)){
        mensaje(msjRequisitos, "error", "Error: solo se aceptan archivos PDF, JPG o PNG.");
    }else if(elegido.size > 2 * 1024 * 1024){
        mensaje(msjRequisitos, "error", "Error: el archivo supera los 2 MB.");
    }else{
        documento = elegido.name;
        registrado = "";
        mensaje(msjAvance, "", "");
        mensaje(msjRequisitos, "exito", "Documento adjuntado.");
        mostrarPaso();
    }
    archivo.value = "";
})

btnQuitar.addEventListener("click", () => {
    documento = "";
    registrado = "";
    mensaje(msjAvance, "", "");
    mensaje(msjRequisitos, "aviso", "Documento quitado.");
    mostrarPaso();
})

document.querySelector("#btnVer").addEventListener("click", () => {
    document.querySelector("#lista").classList.toggle("oculto");
})

mostrarPaso();

/*Asistente virtual (simulacion)*/

const formConsulta = document.querySelector("#formConsulta")
const txtPregunta = document.querySelector("#txtPregunta")
const msjRespuesta = document.querySelector("#msjRespuesta")
let respuesta = ""

formConsulta.addEventListener("submit", (a) => {
    a.preventDefault();
    const pregunta = txtPregunta.value.trim().toLowerCase();

    if(pregunta.length < 3){
        respuesta = "";
        mensaje(msjRespuesta, "error", "Error: escribe tu consulta.");
        return;
    }

    if(pregunta.includes("documento") || pregunta.includes("requisito")){
        respuesta = "Necesitas tus datos de identidad y un documento con el nombre, dirección y actividad del negocio.";
    }else if(pregunta.includes("ruc") || pregunta.includes("formaliz")){
        respuesta = "Completa los tres pasos. La inscripción real al RUC se hace en los canales oficiales de SUNAT.";
    }else if(pregunta.includes("gimen") || pregunta.includes("impuesto")){
        respuesta = "Existen distintos regímenes. Revisa cuál corresponde a tu negocio en la fuente oficial.";
    }else{
        respuesta = "No tengo una respuesta de ejemplo. Pregunta por documentos, RUC o régimen.";
    }
    mensaje(msjRespuesta, "exito", "Respuesta simulada: " + respuesta);
})

document.querySelector("#btnLeer").addEventListener("click", () => {
    if(respuesta === ""){
        mensaje(msjRespuesta, "aviso", "Aviso: primero escribe una consulta.");
        return;
    }
    const voz = new SpeechSynthesisUtterance(respuesta);
    voz.lang = "es-PE";
    speechSynthesis.cancel();
    speechSynthesis.speak(voz);
})
