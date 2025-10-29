let frase = "La tecnología avanza";

let cantidad = frase.length;

console.log("=== CONTADOR DE CARACTERES ===");
console.log(`Frase ingresada: "${frase}"`);
console.log(`La frase tiene un total de ${cantidad} caracteres.`);

if (cantidad < 15) {
  console.log("Es una frase corta.");
} else if (cantidad >= 15 && cantidad <= 25) {
  console.log("Es una frase de longitud media.");
} else {
  console.log("Es una frase larga.");
}
