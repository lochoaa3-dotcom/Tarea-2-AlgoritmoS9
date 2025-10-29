let n = 6;
let valores = [3, -5, 0, 7, -1, -8];
let negativos = 0;

for (let i = 0; i < n; i++) {
  if (valores[i] < 0) {
    negativos = negativos + 1;
  }
}

console.log("Valores:", valores);
console.log("Cantidad de números negativos:", negativos);
