//04) Leia uma temperatura em graus Celsius e diga se a água estaria no estado
//sólido (≤0), líquido (entre 0 e 100) ou gasoso (>100).

const readline = require("readline-sync")
let temp= readline.question("Informe a temperatura da agua: ")
if (temp <= 0) {
    console.log ("A agua esta no estado solido!")
}

else if (temp <= 100) {
    console.log ("A agua esta no estado liquido!")
}

else {
    console.log ("A agua esta no estado gasoso!")
}