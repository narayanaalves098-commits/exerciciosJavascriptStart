/*30) Simulação de Caixa Registradora: Peça o valor de cada produto. Continue
pedindo até que o usuário digite 0. No final, exiba o valor total da compra.*/

const readline = require ("readline-sync")
let valor=""
let soma= 0
do {
       valor= Number(readline.question("Informe o valor de cada produto: "))
       soma+=valor
} while(valor != 0)

    console.log(`O valor total da compra foi ${soma.toFixed(2)}`)

