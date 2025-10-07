//02) Em um show, só entra quem tiver 18 anos ou mais. Leia a idade do usuário e
//informe se ele pode ou não entrar.

const readline = require("readline-sync")
let idade= readline.question("Informe sua idade: ")
if (idade >=18) {
    console.log ("Voce pode entrar no show!")
}

else {
    console.log ("Voce é menor de idade. Nao pode entrar no show!")
}
