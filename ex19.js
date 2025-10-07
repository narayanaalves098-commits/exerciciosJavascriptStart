//19) Pergunte ao usuário quantos números ele deseja digitar. Leia cada número em
//um for, calcule a soma e depois a média. Mostre todos os números digitados e a
//média com duas casas decimais.

const readline = require ("readline-sync")
let quant= Number(readline.question("Quantos numeros voce deseja digitar? "))
let lista=[]
let soma=0
for (i=1; i<=quant; i++) {
     num= Number(readline.question(`Digite o ${i}o numero: `))
    soma+=num
    lista.push(num)  
}
console.log (`Os numeros digitados foram: ${lista}`)
let media=(soma/quant)
console.log(`A soma dos numeros é: ${soma.toFixed(2)}`)
console.log (`A media da soma dos numeros é ${media.toFixed(2)} `)

