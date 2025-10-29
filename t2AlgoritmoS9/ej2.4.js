let ciudades = ["Milagro", "Guayaquil", "Quito", "Cuenca"];
let ciudadMayor = ciudades[0];
let longitudMayor = ciudadMayor.length;

for (let i = 1; i < ciudades.length; i++) {
  if (ciudades[i].length > longitudMayor) {
    ciudadMayor = ciudades[i];
    longitudMayor = ciudades[i].length;
  }
}
console.log("La ciudad con más letras es '" + ciudadMayor + "' (" + longitudMayor + " letras).");
