/*29) Cadastro de Nomes até Cancelar: Peça ao usuário que digite nomes e
armazene-os em uma lista. Continue pedindo até que o usuário digite “sair”. Ao final,
exiba a lista com todos os nomes cadastrados.*/
const readline = require ("readline-sync")
let lista=[]
let nome=""
do {
      nome= readline.question("Digite os nomes que deseja: ")
      lista.push(nome)

}while (nome != "sair")

console.log (lista)