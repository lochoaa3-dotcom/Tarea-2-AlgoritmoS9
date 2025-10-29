let n = 5;
let suma = 0;
let contador = 0;

let notas = [65, 80, 90, 50, 75];

for (let i = 0; i < n; i++) {
  if (notas[i] >= 70) {
    suma = suma + notas[i];
    contador = contador + 1;
  }
}
let promedio = suma / contador;

console.log("Notas:", notas);
console.log("Promedio de notas mayores o iguales a 70:", promedio);
