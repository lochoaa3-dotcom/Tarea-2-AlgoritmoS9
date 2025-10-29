let ciudad1 = "Milagro";
let ciudad2 = "Guayaquil";
let longitud1 = ciudad1.length;
let longitud2 = ciudad2.length;

if (longitud1 > longitud2) {
  console.log("La palabra '" + ciudad1 + "' tiene más letras que '" + ciudad2 + "'.");
} 
else if (longitud2 > longitud1) {
  console.log("La palabra '" + ciudad2 + "' tiene más letras que '" + ciudad1 + "'.");
} 
else {
  console.log("Ambas ciudades tienen la misma cantidad de letras.");
}
