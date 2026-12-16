/** 
let garrafa = 2000
let gole = 250
while (garrafa>0){
    console.log("GOLE", garrafa)
    garrafa = garrafa - gole
}*/

/**
let gole = 250;
let capacidadeML = 2*1000;
let cont = 0;

while(capacidadeML>0){
    capacidadeML = capacidadeML - gole;
    cont +=1
}

console.log(cont)
*/

let nome = null;
let senha = null;

do{
    nome = "emanuel"
    senha = "emanuel"
    if (senha===nome){
        console.log("Senha igual ao nome!")
    }
} while(senha===senha)