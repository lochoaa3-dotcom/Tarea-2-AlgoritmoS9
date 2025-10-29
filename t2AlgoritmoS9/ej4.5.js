let numeros = [2, 5, 8, 9, 4, 7];

let sumaPares = 0, sumaImpares = 0;
let contPares = 0, contImpares = 0;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    sumaPares = sumaPares + numeros[i];
    contPares = contPares + 1;
  } else {
    sumaImpares = sumaImpares + numeros[i];
    contImpares = contImpares + 1;
  }
}

let promPares = sumaPares / contPares;
let promImpares = sumaImpares / contImpares;

console.log("Números:", numeros);
console.log("Promedio de pares:", promPares);
console.log("Promedio de impares:", promImpares);