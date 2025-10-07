//13) Solicite ao usuário um número inteiro de 1 a 10. Usando for, mostre a tabuada
//desse número (de 1 até 10).
const readline = require ("readline-sync")
let num= Number(readline.question("Informe um numero: "))
console.log (`TABUADA DO NUMERO ${num}: `)
for (i=0; i<=10; i++) {
    console.log(`${num} x ${i} = ${num*i}`)
}