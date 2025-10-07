//40) Lista de Compras: Peça que o usuário insira itens em uma lista de compras.
//Continue pedindo até que o usuário digite “sair”. Exiba a lista final.
const readline = require ("readline-sync")
let n="" 
let lista=[]
console.log("Insira itens na lista de compras ou digite sair para finalizar.")
do {
  n= readline.question("Informe o item: ")
  lista.push(n)

} while(n!="sair")
lista.pop()
    console.log(lista)

    