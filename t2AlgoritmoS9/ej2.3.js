let productos = ["Laptop", "Celular", "Tablet"];

for (let i = 0; i < productos.length; i++) {
  let nombre = productos[i];
  let invertido = "";

  for (let j = nombre.length - 1; j >= 0; j--) {
    invertido = invertido + nombre[j];
  }
  console.log("El producto '" + nombre + "' invertido es: " + invertido);
}