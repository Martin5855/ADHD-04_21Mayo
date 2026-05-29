/*importar nos permite utilizar un archivo externo  */
import { ContarVocales } from "./ContarVocales.js";
/*recibir los datos de la INterfaz gráfica (página web) */
const texto = document.getElementById("texto") as HTMLInputElement;
const btnContarVocales = document.getElementById("btnContarVocales") as HTMLButtonElement;
const respuesta = document.getElementById("resultado_vocales") as HTMLParagraphElement;

btnContarVocales.addEventListener("click", (e) => {
    console.log("Botón de contar vocales clickeado");
    e.preventDefault(); // Evitar que el formulario se envíe y la página se recargue
    //crear un objeto de la clase ContarVocales = instanciar la clase
    const Objeto = new ContarVocales();
    //asignar el texto, necesito hacer un parceo/casting para convertir el valor del input a string
    Objeto.setTexto(String(texto.value));
    //mostrar el resultado en la página web
    respuesta.innerHTML = "Cantidad de vocales: " + Objeto.contarVocales();
});

   