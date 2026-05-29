import { ContarVocales } from "./ContarVocales.js";
console.log("Archivo objetoContarVocales.js cargado correctamente");
const texto = document.getElementById("texto");
const btnContarVocales = document.getElementById("btnContarVocales");
const respuesta = document.getElementById("resultado_vocales");
btnContarVocales.addEventListener("click", (e) => {
    console.log("Botón de contar vocales clickeado");
    e.preventDefault();
    const Objeto = new ContarVocales();
    Objeto.setTexto(String(texto.value));
    respuesta.innerHTML = "Cantidad de vocales: " + Objeto.contarVocales();
});
