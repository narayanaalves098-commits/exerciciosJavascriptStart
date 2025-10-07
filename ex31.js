/*31) Contagem Regressiva com While: Peça ao usuário um número inicial. Faça uma
contagem regressiva até 0, exibindo os números no processo.*/


const readline = require ("readline-sync")
let num= readline.question("Informe um numero: ")
while(num>0){
        console.log (num)
       num--   

}