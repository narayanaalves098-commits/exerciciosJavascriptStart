//24) Solicite números ao usuário e some-os. O programa deve continuar pedindo
//números até que o usuário digite 0. Ao final, mostre apenas a soma total.
const readline = require ("readline-sync")
let soma=0
let menu= ""
do {
      menu= Number(readline.question("Digite os numeros que deseja: "))
      soma+=menu
} while (menu!=0)

     console.log (`A soma é: ${soma}`)