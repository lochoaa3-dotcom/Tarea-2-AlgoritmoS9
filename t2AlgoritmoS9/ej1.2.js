let titulo = "Programación avanzada";
let vocal = "a";
let contador = 0;

for (let i = 0; i < titulo.length; i++) {
  if (titulo[i] === vocal || titulo[i] === "A") {
    contador = contador + 1;
  }
}
console.log("Título:", titulo);
console.log("Vocal buscada:", vocal);
console.log("La vocal aparece", contador, "veces en el título.");
