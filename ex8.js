//08) Leia a idade e classifique: Infantil (até 12), Juvenil (13–17), Adulto (18–39),
//Master (40+).
const readline = require("readline-sync")
let idade= readline.question("Informe sua idade: ")
if (idade <=12) {
    console.log ("Infatil")
}

else if (idade <=17) {
    console.log ("Juvenil")
}

else if (idade <=39) {
    console.log ("Adulto")
}

else {
    console.log("Master")
}