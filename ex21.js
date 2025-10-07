/*21) Peça ao usuário um número N.
Use for para verificar se o número é primo (tem apenas dois divisores: 1 e ele
mesmo).
Exiba os divisores encontrados e uma mensagem final:
• “É primo” ou
• “Não é primo”.*/
const readline = require ("readline-sync")
let num= Number(readline.question("Informe um numero: "))
let lista=[]
for(let i=1; i<=num; i++){
   if (num%i===0) {//se o numero dividido por i der resto 0, entra pra lista.
    lista.push(i)//puxa o i pra lista q foram os numeros q dividiram por 9
   }}

console.log (`Os divisores encontrados foram: ${lista}`)
   if (lista.length ===2 ) {// se na lista estiver apenas 2 numeros, o numero é primo
    console.log ("O numero é primo!")
   }
   else  {
    console.log ("Nao é primo!")// se tiver mais, n é primo.
   }
    
