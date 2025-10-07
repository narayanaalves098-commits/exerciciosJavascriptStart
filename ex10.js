//10) Leia um número de 1 a 7 e exiba o dia correspondente (1=Domingo...7=Sábado).
//Se fora dessa faixa, exiba erro.

const readline = require ("readline-sync")
 let lista= ["", "Domingo", "Seg", "Terc", "Qua", "Qui", "Sex", "Sab"]
 let num= readline.question("Informe um numero: ")
if (num > 1 && num <=7) {
  console.log (`${num} = ${lista[num]}`) 
}
else {
    console.log ("Erro")
}
