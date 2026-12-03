/** ATIVIDADE  001 */
let nome = "emanuel";
let idade = 23;
let email = "emanuel@gmail.com"
let profisão = "desenvolvedor web";
let conta = "ativo"

console.log(
  "Atv 001 - ",
  "Nome: " + nome + " (" + typeof nome + ")",
  "Idade: " + idade + " (" + typeof idade + ")",
  "E-mail: " + email + " (" + typeof email + ")",
  "Profissão: " + profisão + " (" + typeof profisão + ")",
  "Status da Conta: " + conta + " (" + typeof conta + ")"
);
/** ATIVIDADE  002 */
let n1 = 10;
let n2 = 30;

let soma = n1 + n2;
let multiplicao = n1 * n2;
let divisão = n2 / n1;
let subtração = n2 - n1;
let resto = 30%10;
let potencializacao = n1**n2;

console.log("atv 002 - ", "+ : "+soma, "*: "+multiplicao, "/: "+divisão, "-: "+subtração, "%: "+resto, "**: "+potencializacao)

/** ATIVIDADE  003 */

let monitor = 900;
let mouse = 80;
let teclado = 150;

let qntmonitor = 1;
let qntmouse = 1;
let qntteclado = 2;

let total = (monitor+mouse) + (teclado*2)


console.log("ATV 003 - ", "Total:"+ total)

/** ATIVIDADE 004 */

let valor = 350;
let desconto = 0.85;

let totaldesc = valor*desconto;

console.log("ATV 004 -", "Desconto: " + totaldesc);


/** ATIVIDADE 005 */

let nota1 = 8.5;
let nota2 = 7.0;
let nota3 = 9.2;
let nota4 = 6.8;

let media = (nota1 + nota2 + nota3 + nota4) / 4

console.log("ATV 005 - ", "Média: "+ media)

/** ATIVIDADE 006 */


let joao = 17
let maria = 18
let thiago = 25

let Maioridade = 18

console.log("ATV 006 -", "Joao é maior de idade? ", + joao>=Maioridade, "Maria é maior de idade? ", + maria>=Maioridade,
  "Thiago é maior de idade? ", + thiago>=Maioridade)

  /**  ATIVIDADE 007 */

let und = 25;
let cliente = 8

let estoque = und

console.log( 
  "o estoque tem suficiente? ", + estoque>=und,
  "A compra e maior que o estoque? ", + estoque<=cliente,
  "sobra itens no estoque? ", estoque>=cliente
)

