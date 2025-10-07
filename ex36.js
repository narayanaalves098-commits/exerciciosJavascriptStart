//36) Maior e Menor Número em Vetor: Solicite que o usuário digite N números e
//guarde-os em uma lista. Depois, encontre o maior e o menor valor da lista.

const readline = require ("readline-sync")
let n= ""
lista=[]
do {
 n= (readline.question("Digite os numeros que deseja e sair quando terminar: "))
 lista.push(n)

} while (n!="sair")

lista.pop()
   for (let i=0; i<lista.length; i++){
        lista.sort((a, b) => b - a)//organizar a lista do maior pro menor        
   }
  console.log (`O maior numero é ${lista[0]}`)

 for (let i=0; i<lista.length; i++){
        lista.sort((a, b) => a - b) // organizar a lista do menor pro maior
        }
        console.log(`O menor numero é ${lista[0]}`)
