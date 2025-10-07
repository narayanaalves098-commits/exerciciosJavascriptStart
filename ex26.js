//26) Validação de Nota com Do While: Peça uma nota ao usuário (0–10). Continue
//pedindo enquanto o valor digitado não estiver no intervalo válido.

const readline = require ("readline-sync")
let nota=""
do {
      nota= Number(readline.question("Informe uma nota (0-10): "))

}while (nota>10)