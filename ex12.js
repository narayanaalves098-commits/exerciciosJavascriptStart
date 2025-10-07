//12) Peça ao usuário um número inteiro positivo N. Utilizando um laço for, imprima
//na tela todos os números de 1 até N, acompanhados de uma mensagem
//explicativa.

const readline = require ("readline-sync")
let num = readline.question("Informe um numero positivo: ")
console.log(`CONTAGEM DOS NUMEROS ATE O ${num}: `)
for (n=1; n<=num; n++) {
    console.log (n)
}
    