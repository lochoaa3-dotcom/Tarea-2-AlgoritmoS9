let cargo = "Director General Académico";
let iniciales = "";
iniciales = iniciales + cargo[0] + ".";

for (let i = 0; i < cargo.length; i++) {
  if (cargo[i] === " ") {
    iniciales = iniciales + cargo[i + 1] + ".";
  }
}
console.log("Cargo:", cargo);
console.log("Iniciales:", iniciales);