//17) Solicite base e expoente ao usuário. Calcule base ^ expoente utilizando apenas
//multiplicações dentro de um for (sem usar Math.pow).

const readline = require ("readline-sync")
let base= Number(readline.question("Informe a base: "))  
let expo= Number(readline.question("Informe o expoente: "))  
let resultado =1
for (i=1; i<=expo; i++){
   resultado*=base
  
}
 console.log(`${resultado}`)
