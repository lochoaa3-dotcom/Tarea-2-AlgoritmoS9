let calificaciones = [65, 80, 90, 50, 75];

let suma = 0;
let contador = 0;

for (let i = 0; i < calificaciones.length; i++) {
  if (calificaciones[i] >= 70) {
    suma = suma + calificaciones[i];
    contador = contador + 1;
  }
}

let promedio = suma / contador;

console.log("Calificaciones:", calificaciones);
console.log("Promedio de notas mayores o iguales a 70:", promedio);