//14) Leia um número N. Use for para somar todos os números de 1 até N.
const readline = require ("readline-sync")
let n= Number(readline.question("Informe um numero: "))  
soma=0
for (i=1; i<=n; i++) { 
    soma+=i
}
console.log(`A soma de todos numeros é ${soma}`)