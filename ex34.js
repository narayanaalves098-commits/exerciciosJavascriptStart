//34) Cadastro de 5 Nomes: Solicite que o usuário insira 5 nomes. Armazene-os em
//uma lista. Exiba todos os nomes na ordem em que foram digitados.

const readline = require ("readline-sync")
console.log("A seguir, informe 5 nomes!")
let nomes=5
lista=[]
for (i=1; i<=nomes; i++) {
    let nomes= readline.question(`Insira o ${i}o nome: `)
    lista.push(nomes)
}

console.log(lista)