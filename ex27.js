/*27) Sistema de Login com Tentativas Limitadas: Solicite login e senha ao
usuário. Permita no máximo 3 tentativas. Se acertar, exiba mensagem de acesso. Se
errar as 3 vezes, exiba mensagem de bloqueio.*/

const readline = require ("readline-sync")
let login= ""
let senha=""
let tentativas= 3
do  {

    login= readline.question("Informe o login: ")
    senha= (readline.question("Informe a senha: "))
    if (login=== "Nara" && senha=== "1234"){
       console.log ("Acesso liberado")
       break// parar o loop
    }
    else if (login!= "Nara" || senha!= "1234") {
        tentativas--
        console.log (`Voce tem ${tentativas} tentativas`)
    }
} while (tentativas!=0)

    
if(tentativas===0){
    console.log("Sua conta foi bloqueada!")
}
 