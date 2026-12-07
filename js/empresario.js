const menuSimulador = document.querySelector("#menuSimulador")
const menuHistorial = document.querySelector("#menuHistorial")
const menuDeclaraciones = document.querySelector("#menuDeclaraciones")
const cambiarPerfil = document.querySelector("#cambiarPerfil")
const perfiles = document.querySelector("#perfiles")

/*Menu Simulador*/

menuSimulador.addEventListener("click", (s) => {
    s.preventDefault();
    const sectionS=document.querySelector("#simulador");
    sectionS.scrollIntoView({behavior:"smooth", block:"center"});
})

/*Menu Historial*/

menuHistorial.addEventListener("click", (h) => {
    h.preventDefault();
    const sectionH=document.querySelector("#historial");
    sectionH.scrollIntoView({behavior:"smooth", block:"center"});
})

/*Menu Declaraciones*/

menuDeclaraciones.addEventListener("click", (d) => {
    d.preventDefault();
    const sectionD=document.querySelector("#declaraciones");
    sectionD.scrollIntoView({behavior:"smooth", block:"center"});
})

document.querySelector("#btnComenzar").addEventListener("click", () => {
    menuSimulador.click();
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

/*Simulador*/

const formSimulador = document.querySelector("#formSimulador")
const selPeriodo = document.querySelector("#selPeriodo")
const txtIngresos = document.querySelector("#txtIngresos")
const msjSimulador = document.querySelector("#msjSimulador")
const msjDeclaracion = document.querySelector("#msjDeclaracion")
const txtEstado = document.querySelector("#txtEstado")
const btnConfirmar = document.querySelector("#btnConfirmar")

let periodo = localStorage.getItem("periodo") || "Noviembre"
let ingresos = Number(localStorage.getItem("ingresos")) || 5000
let sinCalcular = false

/*Tasa de ejemplo del 7%*/
function calcular(){
    return Math.round(ingresos * 7) / 100;
}

/*Constancia del periodo, vacio si no se ha enviado*/
function constancia(mes){
    if(mes === "Octubre"){
        return "SC-2026-10-0001";
    }
    return localStorage.getItem("enviado" + mes) || "";
}

function mostrarDatos(){
    document.querySelector("#txtEstimacion").textContent = "Estimación: S/ " + calcular();
    document.querySelector("#desgloseIngresos").textContent = "Ingresos: S/ " + ingresos.toFixed(2);
    document.querySelector("#desgloseTotal").textContent = "Estimación: S/ " + calcular();
    document.querySelector("#txtResumen").textContent = "Periodo: " + periodo.toLowerCase() + " | Importe: S/ " + calcular();

    const numero = constancia(periodo);
    if(numero){
        txtEstado.textContent = "✓ Estado: enviada (simulación)";
        txtEstado.className = "enviada";
        document.querySelector("#txtConstancia").textContent = "Constancia simulada: " + numero;
        btnConfirmar.textContent = "Declaración enviada";
        btnConfirmar.disabled = true;
    }else{
        txtEstado.textContent = "Estado: pendiente de confirmación";
        txtEstado.className = "urgente";
        document.querySelector("#txtConstancia").textContent = "Seguimiento / constancia al enviar.";
        btnConfirmar.textContent = "Confirmar envío";
        btnConfirmar.disabled = false;
    }

    if(constancia("Noviembre")){
        document.querySelector("#itemNoviembre").textContent = "Noviembre · Declaración · Enviada";
    }
    document.querySelector("#itemDiciembre").classList.toggle("oculto", constancia("Diciembre") === "");
}

formSimulador.addEventListener("submit", (s) => {
    s.preventDefault();
    const valor = Number(txtIngresos.value.replace(/\s/g, ""));

    if(!valor || valor <= 0 || valor > 1000000){
        mensaje(msjSimulador, "error", "Error: ingresa un importe mayor que 0 y hasta 1 000 000. Usa punto para decimales.");
        return;
    }

    ingresos = valor;
    periodo = selPeriodo.value;
    sinCalcular = false;
    localStorage.setItem("ingresos", ingresos);
    localStorage.setItem("periodo", periodo);
    mensaje(msjSimulador, "exito", "Cálculo actualizado.");
    mensaje(msjDeclaracion, "", "");
    mostrarDatos();
})

/*Aviso cuando los datos cambian sin calcular*/

function datosCambiados(){
    sinCalcular = true;
    mensaje(msjSimulador, "aviso", "Aviso: cambiaste los datos, pulsa Calcular.");
}

txtIngresos.addEventListener("input", datosCambiados)
selPeriodo.addEventListener("change", datosCambiados)

document.querySelector("#btnDesglose").addEventListener("click", () => {
    document.querySelector("#desglose").classList.toggle("oculto");
})

document.querySelector("#btnPlazos").addEventListener("click", () => {
    document.querySelector("#plazos").classList.toggle("oculto");
})

document.querySelector("#btnHistorial").addEventListener("click", () => {
    document.querySelector("#anteriores").classList.toggle("oculto");
})

/*Corregir datos*/

document.querySelector("#btnCorregir").addEventListener("click", () => {
    menuSimulador.click();
    txtIngresos.focus({preventScroll:true});
    mensaje(msjSimulador, "aviso", "Corrige el periodo o los ingresos y pulsa Calcular.");
})

/*Confirmar envio*/

btnConfirmar.addEventListener("click", () => {
    if(sinCalcular){
        mensaje(msjDeclaracion, "aviso", "Aviso: hay cambios sin calcular. Pulsa Calcular antes de enviar.");
        return;
    }

    /*Evita envios duplicados*/
    if(constancia(periodo)){
        mostrarDatos();
        return;
    }

    if(confirm("¿Enviar la declaración de " + periodo.toLowerCase() + " por S/ " + calcular() + "? Después no podrás modificarla.")){
        const numero = "SC-2026-" + Date.now().toString().slice(-6);
        localStorage.setItem("enviado" + periodo, numero);
        mostrarDatos();
        mensaje(msjDeclaracion, "exito", "Declaración enviada (simulación).");
    }else{
        mensaje(msjDeclaracion, "aviso", "Envío cancelado, no se envió nada.");
    }
})

/*Revision orientativa (simulacion)*/

document.querySelector("#btnRevisar").addEventListener("click", () => {
    const msjRevision = document.querySelector("#msjRevision");

    if(sinCalcular){
        mensaje(msjRevision, "aviso", "Revisión simulada: hay cambios sin calcular.");
    }else if(constancia(periodo)){
        mensaje(msjRevision, "aviso", "Revisión simulada: " + periodo.toLowerCase() + " ya tiene una declaración enviada.");
    }else if(ingresos > 9600 || ingresos < 2400){
        mensaje(msjRevision, "aviso", "Revisión simulada: tus ingresos difieren mucho de octubre (S/ 4800), verifica el importe.");
    }else{
        mensaje(msjRevision, "exito", "Revisión simulada: no se ven diferencias. Confirma que el periodo y el importe sean correctos.");
    }
})

selPeriodo.value = periodo
if(ingresos !== 5000){
    txtIngresos.value = ingresos
}
mostrarDatos();
