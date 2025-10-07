//23) Crie um programa que exiba um menu com opções (ex: 1 – Mostrar mensagem,
//2 – Mostrar hora, 0 – Sair). O menu deve ser repetido até que o usuário digite 0.
const readline = require ("readline-sync")
let menu=""
do{
     menu= Number(readline.question(`Selecione uma opcao:\n 1- Mostrar uma mensagem\n 2- Mostrar hora\n 0- Sair\n `))
     
} while (menu!=0)

