/*25) Jogo da Adivinhação: Gere aleatoriamente um número entre 1 e 50. O usuário
deve tentar adivinhar. Após cada tentativa, informe se o número digitado é maior ou
menor que o número secreto. O jogo termina quando o usuário acertar.*/

const readline = require ("readline-sync")
let num=34
let adv=""
do  {
     adv=  Number(readline.question("Informe um numero aleatorio: "))
    if (adv <num) {
         console.log("O numero é menor que o numero secreto")
    }
    else if (adv >num){
        console.log("O numero é maior que o numero secreto")
    }
    
   else {
    console.log ("Voce acertou! 34 é o numero secreto.")
   }

} while (num != adv)
