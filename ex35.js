//35) Busca em Lista de Nomes: Peça ao usuário para digitar vários nomes e
//armazená-los em uma lista. Depois, pergunte um nome e informe se ele está na
//lista.
const readline = require ("readline-sync")
let nomes= ""
let continuar=""
let lista= []
let valor=""
do {
    nomes= readline.question("Digite o nome que deseja: ")
    continuar= readline.question("Deseja continuar?\n sim\n nao\n    ")
     lista.push(nomes)
}while(continuar!="nao")

    console.log("Agora, vamos verificar se o nome infomrado esta na lista!")
let nome= readline.question("Informe um nome: ")
 for(let i=0; i<lista.length; i++) {
   valor= lista[i]
    if(valor===nome) { 
        console.log("Esta na lista!")
        break
      }
    }
    if (valor != nome) {
        console.log("Nao esta na lista!")
    }