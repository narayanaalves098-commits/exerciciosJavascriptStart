//01) Um caixa eletrônico precisa identificar se o valor de saque digitado é par ou
//ímpar para escolher a gaveta de cédulas correta. Leia um número inteiro e exiba
//“Par” ou “Ímpar”.

const readline = require("readline-sync")
let num= Number(readline.question("Digite o valor do saque: "))
if (num %2==0){
    console.log(`${num} é par!`)
}

else {
    console.log (`${num} é impar!`)
}
