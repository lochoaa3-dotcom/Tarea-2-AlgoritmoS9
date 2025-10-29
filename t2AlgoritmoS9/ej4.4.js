let numeros = [3, 5];

for (let i = 0; i < numeros.length; i++) {
  console.log("Tabla del " + numeros[i] + ":");

  for (let j = 1; j <= 10; j++) {
    console.log(numeros[i] + " x " + j + " = " + (numeros[i] * j));
  }

  console.log("--------------------");
}