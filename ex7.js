//07) Compare usuário e senha digitados com valores fixos. Se corretos, acesso
//liberado; senão, negado.

const readline = require("readline-sync")
let usuario= readline.question("Digite o nome de usuario: ")
let senha= readline.question("Digite a senha: ")

if (usuario === "Narayana"  &&  senha === "1234") {
    console.log("Acesso Liberado!")
}

else {
    console.log ("Acesso Negado!")
}

console.log ("Fim do programa!")