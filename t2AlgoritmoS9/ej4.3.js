let edades = [17, 20, 35, 15, 18];

let sumaMayores = 0, sumaMenores = 0;
let contMayores = 0, contMenores = 0;

for (let i = 0; i < edades.length; i++) {
  if (edades[i] >= 18) {
    sumaMayores = sumaMayores + edades[i];
    contMayores = contMayores + 1;
  } else {
    sumaMenores = sumaMenores + edades[i];
    contMenores = contMenores + 1;
  }
}

let promMayores = sumaMayores / contMayores;
let promMenores = sumaMenores / contMenores;

console.log("Edades:", edades);
console.log("Promedio de mayores de edad:", promMayores);
console.log("Promedio de menores de edad:", promMenores);