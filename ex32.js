/*32) Sequência Crescente até Limite: Peça ao usuário um número limite. Comece em
1 e continue imprimindo números até ultrapassar esse limite.*/

const readline = require ("readline-sync")
let num= Number(readline.question("Informe um numero: "))
let soma=0
while(soma<=num){
               soma++
        console.log(soma)
     
}
