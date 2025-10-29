let producto = "Laptop";
let invertido = "";

for (let i = producto.length - 1; i >= 0; i--) {
  invertido = invertido + producto[i];
}
console.log("Producto original:", producto);
console.log("Producto invertido:", invertido);
