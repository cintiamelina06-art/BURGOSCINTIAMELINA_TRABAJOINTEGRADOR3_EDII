const numero1 = 
document.getElementById("numero1"); 
const numero2 = 
document.getElementById("numero2"); 
const boton = 
document.getElementById("calcular");
const resultado = 
document.getElementById("resultado");
const operacion =
document.getElementById("operacion");

boton.addEventListener("click", hacerCalculo);

function hacerCalculo() {
const n1 = Number (numero1.value);
const n2 = Number (numero2.value);
const op = operacion.value;

let total;
if (numero1.value === "" ||
numero2.value === "" ) {
        resultado.textContent = "Ingresa los dos numeros";
                                                 return;
}

if (op === "+") {
    total = n1 + n2;
} else if (op === "-") {
    total = n1 - n2;
}else if (op === "*") {
    total = n1 * n2;
}else if (op === "/") {
    if(n2 === 0) {
        resultado.textContent = "No se puede dividir por cero";
        return;
    }
    total = n1 / n2;
}
resultado.textContent = total;
console.log("La funcion calcular se ejecuto");
}