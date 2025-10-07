//15) Peça ao usuário um número inteiro positivo N. Calcule o fatorial de N
//(N! = N*(N-1)*(N-2)*...*1) usando for.

const readline = require ("readline-sync")

let n= Number(readline.question("Informe um numero: "))  
let fat=1
for (i=1; i<=n; i++) {
   fat*=i
}
 console.log(`O fatorial de ${n} é ${fat}`)


