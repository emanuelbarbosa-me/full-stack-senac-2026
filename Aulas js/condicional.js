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


/** ATIVIDADE 006 */

/** Teste com 10, 9, 7.5, 5, 4.9 e -1. */
let nota1 = -1


if (nota1>=9){
    console.log("ARV - 006", "Seu conceito e  A")
}

else if (nota1>=7 && nota1<9){
    console.log("ARV - 006", "Seu conceito e  B")
}

else if (nota1>=5 && nota1<7){
    console.log("ARV - 006", "Seu conceito e  C")
}

else if (nota1<5 && nota1>0){
    console.log("ARV - 006", "Seu conceito e  D")
}

else {
    console.log("ARV - 006", "Nota invalida")
}


/** ATIVIDADE 007 */


let temperatura = 12

if (temperatura<12) {
    console.log("ARV - 007", `C${temperatura}, recomende a roupa: frio, casaco pesado`)
}

else if (temperatura>=12 || temperatura<20) {
    console.log("ARV - 007", `C${temperatura}, recomende a roupa: fresco, uma blusa`)
}

else if (temperatura>=20 || temperatura<28) {
    console.log("ARV - 007", `C${temperatura}, recomende a roupa: agradável, camiseta`)
}

else {
    console.log("ARV - 007", `C${temperatura}, recomende a roupa: agradável, camiseta`)
}


/** ATIVIDADE 008 */

let dia = 1

switch (dia){
    case 1:
        console.log("ARV - 009", "Domigo")
        break
    case 2:
        console.log("ARV - 009", "Segunda")
        break
    case 3:
        console.log("ARV - 009", "Terça")
        break
    case 4:
        console.log("ARV - 009", "Quarta")
        break
    case 5:
        console.log("ARV - 009", "Quinta")
        break
    case 6:
        console.log("ARV - 009", "Sexta")
        break
    case 7:
        console.log("ARV - 009", "Sabado")
        break
    default:
        console.log("ARV - 009", "Numero inválido")
    
}


/** ATIVIDADE 010*/

let academia = "Quarta"

switch (academia){
    case "Domigo":
        console.log("ARV - 010", "Domigo FECHADO")
        break
    case 'Segunda':
        console.log("ARV - 010", "Segunda das 6h às 23h")
        break
    case "Terça":
        console.log("ARV - 010", "Terça das 6h às 23h")
        break
    case "Quarta":
        console.log("ARV - 010", "Quarta das 6h às 23h")
        break
    case "Quinta":
        console.log("ARV - 010", "Quinta das 6h às 23h")
        break
    case "Sexta":
        console.log("ARV - 010", "Sexta das 6h às 23h")
        break
    case "Sabado":
        console.log("ARV - 010", "Sabado das 8h às 14h")
        break
    default:
        console.log("ARV - 010", "Dia inválido")
    
}



/** ATIVIDADE 011*/


let consumoKwh = 180;
let bandeira = "amarela";

let valorConsumo = 0;
let descricaoFaixa = "";

if (consumoKwh <= 100) {
  valorConsumo = consumoKwh * 0.60;
  descricaoFaixa = "até 100 kWh (R$ 0,60/kWh)";
} 
else if (consumoKwh <= 200) {
  valorConsumo = consumoKwh * 0.80;
  descricaoFaixa = "101 a 200 kWh (R$ 0,80/kWh)";
} 
else {
  valorConsumo = consumoKwh * 1.00;
  descricaoFaixa = "acima de 200 kWh (R$ 1,00/kWh)";
}

let acrescimoBandeira = 0;

switch (bandeira.trim().toLowerCase()) {
  case "verde":
    acrescimoBandeira = 0;
    break;
  case "amarela":
    acrescimoBandeira = 10;
    break;
  case "vermelha":
    acrescimoBandeira = 25;
    break;
  default:
    throw new Error(`Bandeira desconhecida: "${bandeira}".`);
}

let total = valorConsumo + acrescimoBandeira;

console.log("ARV - 011", `Faixa: ${descricaoFaixa}`);
console.log("ARV - 011", `Consumo: R$ ${valorConsumo.toFixed(2)} | Bandeira (${bandeira}): R$ ${acrescimoBandeira.toFixed(2)}`);
console.log("ARV - 011", `Total: R$ ${total.toFixed(2)}`);


/** ATIVIDADE 012*/

let minutos = 135;
let mensalista = false;

if (mensalista) {
  console.log(`ARV - 012, ${minutos} min: pague R$ 0.00`);
} 
else if (minutos <= 15) {
  console.log(`ARV - 012, ${minutos} min: pague R$ 0.00`);
} 
else if (minutos <= 60) {
  console.log(`ARV - 012 ${minutos} min: pague R$ 8.00`);
} 
else {
  let extras = Math.ceil((minutos - 60) / 60);
  let total = 8 + (extras * 3);
  console.log(`ARV - 012, ${minutos} min: pague R$ ${total.toFixed(2)}`);
}

/** ATIVIDADE 013*/

let saldo = 1500;
let valorSaque = 200;
let sacadoHoje = 300;
let limiteDiario = 1000

if (valorSaque <= 0) {
  console.log("ARV - 013 Saque negado: o valor precisa ser maior que zero.");
} 
else if (valorSaque % 10 !== 0) {
  console.log("ARV - 013 Saque negado: o valor precisa ser múltiplo de 10.");
} 
else if (valorSaque > saldo) {
  console.log("ARV - 013 Saque negado: saldo insuficiente.");
} 
else if (sacadoHoje + valorSaque > limiteDiario) {
  const restanteDiario = limiteDiario - sacadoHoje;
  console.log(`ARV - 013 Saque negado: excede o limite diário. Você ainda pode sacar R$ ${restanteDiario.toFixed(2)} hoje.`);
} 
else {
  saldo -= valorSaque;
  console.log(`ARV - 013 Saque aprovado! Novo saldo: R$ ${saldo.toFixed(2)}`);
}


/** ATIVIDADE 014*/

let categoria = "conforto";
let distanciaKm = 12;
let hora = 18;

let precoBase = 0;
let precoPorKm = 0;

switch (categoria.trim().toLowerCase()) {
  case "ARV - 014 economico":
    precoBase = 5;
    precoPorKm = 1.80;
    break;
  case "ARV - 014 conforto":
    precoBase = 7;
    precoPorKm = 2.40;
    break;
  case "ARV - 014 premium":
    precoBase = 10;
    precoPorKm = 3.50;
    break;
  default:
    throw new Error(`ARV - 014 Categoria desconhecida: "${categoria}".`);
}

let valorCorrida = precoBase + (distanciaKm * precoPorKm);

let horarioDePico = (hora >= 7 && hora <= 9) || (hora >= 17 && hora <= 19);
if (horarioDePico) {
  valorCorrida *= 1.5;
}

if (valorCorrida < 12) {
  valorCorrida = 12;
}

console.log(`ARV - 01 Total da corrida: R$ ${valorCorrida.toFixed(2)}`);


/** ATIVIDADE 015*/


let diaa = "sabado";
let idadee = 25;
let estudante = true;
let sessao3D = true;

if (idade < 0 || idade > 130) {
  throw new Error("Idade inválida.");
}

let precoBase2 = 0;

switch (diaa) {
  case "ARV - 015 segunda":
  case "ARV - 015 terca":
  case "ARV - 015 quinta":
    precoBase2 = 30;
    break;
  case "ARV - 015 quarta":
    precoBase2 = 20;
    break;
  case "ARV - 015 sexta":
  case "ARV - 015 sabado":
  case "ARV - 015 domingo":
    precoBase2 = 36;
    break;
  default:
    throw new Error("ARV - 01 Dia inválido.");
}

let totall = 0;

if (idadee < 3) {
  total = 0;
} 
else {
  
if (diaa !== "quarta" && (idadee < 12 || idadee >= 60 || estudante)) {
    total = precoBase / 2;
}
else {
    total = precoBase;
  }

if (sessao3D) {
    total += 6;
  }
}

console.log(`Total: R$ ${total.toFixed(2)}`);

