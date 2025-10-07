//05) Leia uma nota (0 a 10). Se ≥7 aprovado, entre 5 e 6.9 recuperação, menor que 5
//reprovado.

const readline = require("readline-sync")
let nota= Number(readline.question("Informe sua nota (0 a 10): "))
if (nota >= 7) {
    console.log("Voce foi aprovado!")
}

else if (nota > 5) {
    console.log ("Voce esta de recuperacao!")
}

else {
    console.log ("Voce foi reprovado!")
}