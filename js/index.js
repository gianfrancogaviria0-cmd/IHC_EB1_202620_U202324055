const menuCalendario = document.querySelector("#menuCalendario")
const menuPendientes = document.querySelector("#menuPendientes")
const menuConsultar = document.querySelector("#menuConsultar")
const cambiarPerfil = document.querySelector("#cambiarPerfil")
const perfiles = document.querySelector("#perfiles")

/*Menu Calendario*/

menuCalendario.addEventListener("click", (c) => {
    c.preventDefault();
    const sectionC=document.querySelector("#calendario");
    sectionC.scrollIntoView({behavior:"smooth", block:"center"});
})

/*Menu Pendientes*/

menuPendientes.addEventListener("click", (p) => {
    p.preventDefault();
    const sectionP=document.querySelector("#pendientes");
    sectionP.scrollIntoView({behavior:"smooth"});
})

/*Menu Consultar*/

menuConsultar.addEventListener("click", (c) => {
    c.preventDefault();
    const sectionC=document.querySelector("#consultar");
    sectionC.scrollIntoView({behavior:"smooth", block:"center"});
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

/*Buscador*/

const formBuscar = document.querySelector("#formBuscar")
const txtBuscar = document.querySelector("#txtBuscar")
const msjBuscar = document.querySelector("#msjBuscar")

formBuscar.addEventListener("submit", (b) => {
    b.preventDefault();
    const texto = txtBuscar.value.trim().toLowerCase();
    let destino = "";
    let nombre = "";

    if(texto.length < 3){
        mensaje(msjBuscar, "error", "Error: escribe al menos 3 letras del servicio.");
        return;
    }

    if(texto.includes("recib") || texto.includes("honorario")){
        destino = "#consultar";
        nombre = "Recibos por honorarios";
    }else if(texto.includes("mite")){
        destino = "#consultar";
        nombre = "Consulta de trámites";
    }else if(texto.includes("calendario") || texto.includes("recordatorio")){
        destino = "#calendario";
        nombre = "Calendario tributario";
    }else if(texto.includes("declara") || texto.includes("venc") || texto.includes("pendiente")){
        destino = "#pendientes";
        nombre = "Declaración mensual";
    }

    if(destino === ""){
        mensaje(msjBuscar, "aviso", "Aviso: sin resultados. Prueba con recibos, trámites, calendario o declaración.");
    }else{
        mensaje(msjBuscar, "exito", "Servicio encontrado: " + nombre);
        document.querySelector(destino).scrollIntoView({behavior:"smooth"});
    }
})

/*Proximo Vencimiento*/

const detalle = document.querySelector("#detalle")
const obligaciones = document.querySelector("#obligaciones")

document.querySelector("#btnDetalle").addEventListener("click", () => {
    detalle.classList.toggle("oculto");
})

document.querySelector("#btnObligaciones").addEventListener("click", () => {
    obligaciones.classList.toggle("oculto");
})

/*Calendario*/

const semanas = [
    ["7", "8", "9", "10", "11", "12", "13"],
    ["14", "[15]", "16", "17", "18", "19", "20"],
    ["21", "22", "23", "24", "25", "26", "27"]
]
const celdas = document.querySelectorAll("#dias td")
const btnAtras = document.querySelector("#btnAtras")
const btnSiguiente = document.querySelector("#btnSiguiente")
let semana = 1

function mostrarSemana(){
    celdas.forEach((celda, i) => {
        celda.textContent = semanas[semana][i];
    })
    btnAtras.disabled = semana === 0;
    btnSiguiente.disabled = semana === 2;
}

btnAtras.addEventListener("click", () => {
    semana--;
    mostrarSemana();
})

btnSiguiente.addEventListener("click", () => {
    semana++;
    mostrarSemana();
})

/*Recordatorio*/

const txtRecordatorio = document.querySelector("#txtRecordatorio")
const formRecordatorio = document.querySelector("#formRecordatorio")
const selMedio = document.querySelector("#selMedio")
const txtFecha = document.querySelector("#txtFecha")
const msjRecordatorio = document.querySelector("#msjRecordatorio")
const btnDeshacer = document.querySelector("#btnDeshacer")
let recordatorio = localStorage.getItem("recordatorio")
let anterior = ""

if(recordatorio === null){
    recordatorio = "correo";
}

function mostrarRecordatorio(){
    if(recordatorio === ""){
        txtRecordatorio.textContent = "Sin recordatorio activo";
    }else{
        txtRecordatorio.textContent = "Recordatorio activo: " + recordatorio;
    }
    localStorage.setItem("recordatorio", recordatorio);
}

document.querySelector("#btnEditar").addEventListener("click", () => {
    formRecordatorio.classList.remove("oculto");
    btnDeshacer.classList.add("oculto");
    mensaje(msjRecordatorio, "", "");
})

document.querySelector("#btnCancelar").addEventListener("click", () => {
    formRecordatorio.classList.add("oculto");
    mensaje(msjRecordatorio, "", "");
})

formRecordatorio.addEventListener("submit", (g) => {
    g.preventDefault();

    if(txtFecha.value < "2026-12-01" || txtFecha.value > "2026-12-15"){
        mensaje(msjRecordatorio, "error", "Error: elige una fecha entre el 1 y el 15 de diciembre.");
        return;
    }

    recordatorio = selMedio.value + " · " + Number(txtFecha.value.slice(8)) + " dic.";
    mostrarRecordatorio();
    formRecordatorio.classList.add("oculto");
    mensaje(msjRecordatorio, "exito", "Recordatorio guardado.");
})

document.querySelector("#btnEliminar").addEventListener("click", () => {
    if(recordatorio === ""){
        mensaje(msjRecordatorio, "aviso", "Aviso: no hay recordatorio para eliminar.");
        return;
    }
    anterior = recordatorio;
    recordatorio = "";
    mostrarRecordatorio();
    formRecordatorio.classList.add("oculto");
    btnDeshacer.classList.remove("oculto");
    mensaje(msjRecordatorio, "aviso", "Recordatorio eliminado.");
})

btnDeshacer.addEventListener("click", () => {
    recordatorio = anterior;
    mostrarRecordatorio();
    btnDeshacer.classList.add("oculto");
    mensaje(msjRecordatorio, "exito", "Recordatorio restaurado.");
})

mostrarRecordatorio();

/*Consulta Rapida*/

const recibos = document.querySelector("#recibos")
const tramites = document.querySelector("#tramites")
const txtConsulta = document.querySelector("#txtConsulta")

function guardarConsulta(nombre){
    localStorage.setItem("consulta", nombre);
    txtConsulta.textContent = "Consulta guardada para continuar: " + nombre + ".";
}

document.querySelector("#btnRecibos").addEventListener("click", () => {
    recibos.classList.toggle("oculto");
    tramites.classList.add("oculto");
    guardarConsulta("Recibos por honorarios");
})

document.querySelector("#btnTramites").addEventListener("click", () => {
    tramites.classList.toggle("oculto");
    recibos.classList.add("oculto");
    guardarConsulta("Consultar trámites");
})

if(localStorage.getItem("consulta")){
    guardarConsulta(localStorage.getItem("consulta"));
}

/*Asistente (simulacion)*/

const txtSugerencia = document.querySelector("#txtSugerencia")
const btnDescartar = document.querySelector("#btnDescartar")

btnDescartar.addEventListener("click", () => {
    if(btnDescartar.textContent === "Descartar"){
        txtSugerencia.textContent = "Sugerencia descartada.";
        btnDescartar.textContent = "Restaurar";
    }else{
        txtSugerencia.textContent = "Revisa tu próximo vencimiento.";
        btnDescartar.textContent = "Descartar";
    }
})
