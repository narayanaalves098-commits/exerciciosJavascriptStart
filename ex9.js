//09) Leia o salário. Se até 2000, isento; entre 2000–5000, 10%; acima de 5000, 20%.
const readline = require("readline-sync")
let salario= Number(readline.question("Informe o seu salario: "))
let desconto1= (salario*0.10)
let desconto2= (salario*0.20)
if(salario <=2000){
    console.log ("Isento!")
}

else if (salario <=5000) {
    let valorTotal= (salario-desconto1)
    console.log(`Seu salario de ${salario} recebeu um desconto de 10%. Seu salario agora é ${valorTotal.toFixed(2)}`)
}

else {
    let valorTotal2=(salario-desconto2)
    console.log (`Seu salario de ${salario} recebeu um desconto de 20%. Seu salario agora é ${valorTotal2.toFixed(2)}`)
    }

    console.log("Fim do programa!")