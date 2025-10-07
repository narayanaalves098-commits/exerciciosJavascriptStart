/*11) Simulador de Bilheteria
Construa um programa que pergunte:
• nome do cliente, idade e valor do ingresso.
• Se idade <18, não vende.
• Se valor ≥100, aplicar desconto de 20%.
• Exiba mensagem final com nome, idade e valor pago.*/

const readline = require ("readline-sync")
let nome= readline.question("Informe o seu nome: ")
let idade= readline.question("Informe sua idade: ")
if (idade <18){
    console.log("Nao vendemos ingresso para menor de idade!")
}

else {
   let ingresso= Number(readline.question("Informe o valor do ingresso: "))
    let desconto= (ingresso*0.20)
    if (ingresso >=100 ){
        let total= (ingresso-desconto)
       console.log (`Seu ingresso de ${ingresso} teve um desconto de 20%!`)

      let lista= [`Nome: ${nome}, Idade: ${idade}, Valor pago: ${total.toFixed(2)}` ]
      console.log (lista)
      }
    }
