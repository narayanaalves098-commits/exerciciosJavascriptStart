//06) Se o cliente gastar mais de R$200, aplique 15% de desconto; senão, apenas 5%.

const readline = require("readline-sync")
let valor= Number(readline.question("Qual valor gasto na compra? "))
let desconto=(valor*0.15)
let desconto2=(valor*0.05)
if (valor >=200) {
    let valorFinal= (valor-desconto)
    console.log(`Voce recebeu um desconto de 15% na sua compra. O valor agora é R$${valorFinal.toFixed(2)}`)
}

else if (valor <200) {
    let valorFinal2= (valor-desconto2)
    console.log (`Voce recebeu um desconto de 5% na sua compra. O valor agora é R$${valorFinal2.toFixed(2)}`)
}

console.log ("Fim do programa!")