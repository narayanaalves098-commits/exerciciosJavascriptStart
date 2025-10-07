//16) Lista de Múltiplos de 5 Exiba todos os múltiplos de 5 no intervalo de 1 até
//100. Além disso, conte quantos múltiplos foram exibidos e mostre o total ao final.

let lista=[]
for (i=1; i<=100; i++){
    if (i%5===0){

        console.log (`${i}`)   
        lista.push(i)
        }
    }
    console.log(`A lista tem ${lista.length} multiplos de 5!`)