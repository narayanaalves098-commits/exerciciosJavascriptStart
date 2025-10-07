/*22) Relatório Escolar
Você foi contratado para criar um sistema que calcule as médias de uma turma.
Regras:
• Pergunte ao usuário quantos alunos serão cadastrados.
• Para cada aluno, peça:
• Nome
• Três notas (0 a 10)
• Calcule a média das três notas.
• Mostre um relatório final com:
• Nome do aluno
• Média (com 2 casas decimais)
• Situação:
• Aprovado (média ≥ 7)
• Recuperação (5 ≤ média < 7)
• Reprovado (média < 5)*/
const readline = require ("readline-sync")
let qtd= Number(readline.question("Quantos alunos serao cadastrados?"))
lista=[] 
for (i=1; i<=qtd; i++) {
    let aluno= readline.question(`Informe o nome do ${i}o aluno: `)
    let nota1= Number(readline.question(`Informe a primeira nota do ${i}o aluno: `))
    let nota2= Number(readline.question(`Informe a segunda nota do ${i}o aluno: `))
    let nota3= Number(readline.question(`Informe a terceira nota do ${i}o aluno: `))
    let media= (nota1+nota2+nota3)/3
    console.log (`Media do ${i}o aluno: ${media.toFixed(2)}`)
    lista.push(`Aluno: ${aluno}`)
    lista.push(`Media: ${media.toFixed(2)}`)
    if (media >=7)  {
          lista.push("Situacao: Aprovado!")
   }
   
   else if (media >=5 ) {
         lista.push ("Situacao: Recuperacao!")
   }

   else {
    lista.push("Situacao: Reprovado")
   }

}
console.log (lista)
