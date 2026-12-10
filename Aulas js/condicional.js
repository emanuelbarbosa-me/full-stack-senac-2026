/** ATIVIDADE 001 */

let idade = 16

if (idade>=18){
    console.log("ARV - 001", "Pode dirigir")
}

else{
    console.log("ARV - 001", "Não pode dirigir")
}

/** ATIVIDADE 002 */

senha = 46

if (senha%2===0) {
    console.log("ARV - 002", "SENHA: ", senha, "GUICHÊ 2 - PAR");
}
else {
    console.log("ARV - 002", "SENHA: ", senha, "GUICHÊ 1 - IMPAR");
}

/** ATIVIDADE 003 */

wife = "pao2026"

if (senha){
    console.log("ARV - 003", "Conectado!");
}
else if (senha) {
    console.log("ARV - 003", "Bom Café!");
}
else {
    console.log("ARV - 003", "Senha Incorreta");
}


/** ATIVIDADE 004 */

compras = 129.90
frete = 19,90

if (compras>=150){
    console.log("ARV - 004", "frete gratis")
}
else {
    console.log("ARV - 004",
        "Valor da compra: ", compras,
        "Total a pagar: ", compras+frete, ("Frete de 19,90"),
        "Faltam: ", 150-(compras=frete), "Para frete gratis"
    )
}


/** ATIVIDADE 005 */


bateria = 19
carregando = false

if (bateria<20 && !carregando){
    console.log("ARV - 005", "Modo economia foi ativado")
}

if (carregando){
    console.log("ARV - 005", `carregando... ${bateria}%`)
}

console.log("ARV - 005", `Nivel Atual de ${bateria}`);


/** ATIVIDADE 003 */

/** Teste com 10, 9, 7.5, 5, 4.9 e -1. */
let nota1 = -1


if (nota1>=9){
    console.log("Seu conceito e  A")
}

else if (nota1>=7 && nota1<9){
    console.log("Seu conceito e  B")
}

else if (nota1>=5 && nota1<7){
    console.log("Seu conceito e  C")
}

else if (nota1<5 && nota1>0){
    console.log("Seu conceito e  D")
}

else {
    console.log("Nota invalida")
}





/** ATIVIDADE 003 */
/** ATIVIDADE 003 */
/** ATIVIDADE 003 */
