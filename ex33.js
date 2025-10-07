3/*3) Desenvolva um programa que simule um caixa de supermercado: O usuário
digita os produtos e valores até escrever “fim”. Cada produto e valor devem ser
armazenados em uma lista. Ao final, mostre o valor total da compra. Pergunte a
forma de pagamento: dinheiro, cartão ou pix. Se for dinheiro, aplicar desconto de
10%. Se cartão parcelado, acrescente taxa de 5%. Exibir nota final com os itens
comprados e o valor a ser pago.*/

        const readline = require ("readline-sync")
        let continuar=""
        let total=0
        let lista=[]
        do {    
        let produto= readline.question("Qual o produto? ")
        let valor= Number(readline.question("Qual o valor do produto? "))
                total+=valor
                lista.push(`Produto: ${produto}, Valor: ${valor}`)
                continuar= readline.question("Deseja incluir mais produtos?\n sim\n fim\n ")
        } while(continuar!="fim")

        console.log(`O valor total da compra foi de ${total.toFixed(2)}`)

        let pag= readline.question("Qual a forma de pagamento? ")
        if(pag==="dinheiro"){
        let desconto= (total*0.10)
        let total0= (total-desconto)
        console.log(`Voce recebeu um desconto de 10% na sua compra`)
        lista.push(`Desconto: ${desconto.toFixed(2)}, Total: ${total0.toFixed(2)}`)
        console.log(lista)
        }
        else if(pag==="cartao"){
                let pagCart=readline.question("O pagamento e a vista ou parcelado?")
                if (pagCart==="parcelado"){
                        
                        let  taxa= (total*0.05)
                        let total1=(total+taxa)
                        console.log("Foi cobrado uma taxa de 5% em cima da sua compra!")
                        lista.push(`Taxa: ${taxa.toFixed(2)}, Total: ${total1.toFixed(2)}`)
                        console.log(lista)
                }
                else if(pagCart==="a vista"){
                        lista.push(`Total: ${total.toFixed(2)}`)
                        console.log(lista)
                }
        }
        else if (pag==="pix"){
                lista.push(`Total: ${total.toFixed(2)}`)
                console.log(lista)
        }

