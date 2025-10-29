let cargos = ["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"];

for (let i = 0; i < cargos.length; i++) {
  let texto = cargos[i];
  let iniciales = "";
  iniciales = iniciales + texto[0] + ".";

  for (let j = 0; j < texto.length; j++) {
    if (texto[j] === " ") {
      iniciales = iniciales + texto[j + 1] + ".";
    }
  }

  console.log("Cargo: " + texto);
    console.log("Iniciales: " + iniciales);
  console.log("--------------------");
}