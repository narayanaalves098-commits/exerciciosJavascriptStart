//03) Leia o preço de dois produtos e informe qual é mais barato. Se forem iguais,
//exiba uma mensagem especial.

const readline = require("readline-sync")
let p1= Number(readline.question("Infome o valor do primeiro produto: "))
let p2= Number(readline.question ("Informe o valor do segundo produto: "))
if (p1 > p2){
    console.log (`O segundo valor é mais barato!`)
}

else if (p1 < p2) {
    console.log (`O primeiro valor é mais barato`)
}

else {
    console.log("Os produtos tem o mesmo valor!")
}