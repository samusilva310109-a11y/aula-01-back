// comentário em linha
/* 
    comentário 
    em 
    bloco

*/

console.log('testando o js')
for(let i = 0; i <= 10; i++){
    if( i % 2 == 0){
        console.log(i)
    }
}


// formas de declarar variáveis
var nome = 'Samuel'; //escopo global. Forma antiga de criar variáveis
let num = 200 //escopo de bloco de código. Forma moderna.
const PI = 3.14; //criação de constantes (boa prática)


//concatenação de dados (texto e variável)
console.log(`o nome do usuário é: ${nome}`);
console.log("o nome do usuário é: " + nome);

//Import da biblioteca readline
//readline -> permite a entrada de dados via terminal
var readLine = require('readline');

//Cria um objeto especialista em entrada de dados pelo terminal
var entradaDeDados = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});

/* 
    três passos:

    1. importar;
    2. criar um objeto;
    3. criar um objeto especializado

*/
//Permite a entrada de dados do usuário
/*
    question -> utiliza uma função de callback
    função de callback -> é uma função particular de um método,
    que é chamada para encaminhar um conteúdo para um desenvolvedor, esse conteúdo
    vem através de uma variável de argumento

    funções callback utilizadas -> function(nomeUser){} e function(emailUser){}

*/


entradaDeDados.question('Digite o seu nome: ', function(nomeUser){
    console.log(`seu nome é ${nomeUser}`);


    entradaDeDados.question('Digite seu email: ', function(emailUser){
        console.log(`O email do usuário ${nomeUser} é ${emailUser}`)
    })
});


