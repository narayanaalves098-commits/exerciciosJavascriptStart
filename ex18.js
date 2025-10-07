//18) Peça um número N. Percorra de 1 até N usando for. Monte duas listas
//diferentes: uma com os números pares e outra com os ímpares. Exiba os dois
//vetores no final.
const readline = require ("readline-sync")
let n= Number(readline.question("Informe um numero: "))
lista=[]
lista2=[]
for (let i=1; i<=n; i++) {
   if (i %2===0){
    lista.push(i)
   }
   else {
    lista2.push(i)
   }
}
console.log(`Os numeros pares de 1 ate ${n} sao ${lista}`)
console.log(`Os numeros impares de 1 ate ${n} sao ${lista2}`)


