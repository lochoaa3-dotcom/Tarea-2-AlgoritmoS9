let titulos = ["Programación avanzada", "Desarrollo web", "Análisis de datos"];
let vocal = "a";

for (let i = 0; i < titulos.length; i++) {
  let titulo = titulos[i];
  let contador = 0;

  for (let j = 0; j < titulo.length; j++) {
    if (titulo[j] === vocal || titulo[j] === "A") {
      contador = contador + 1;
    }
  }

  console.log("El título '" + titulo + "' tiene " + contador + " veces la vocal '" + vocal + "'.");
}