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

console.log( "ATV 007 - ",
  "o estoque tem suficiente? ", + estoque>=und,
  "A compra e maior que o estoque? ", + estoque<=cliente,
  "sobra itens no estoque? ", estoque>=cliente
)

/** ATIVIDADE 008 */

let valor1 = 10;
let valor2 = "10";
let valor3 = 20;


let a1 = valor1 == valor2;
let a2 = valor1 === valor2;
let n3 = valor1 != valor2;
let n4 = valor1 !== valor2;
let n5 = valor1 > valor3;
let n6 = valor3 >= valor1;
let n7 = valor1 <= valor3;

console.log("ATV 008 - ", a1, a2, n3, n4, n5, n6, n7)


/** ATIVIDADE 009 */


let aluno1 = 8;
let freqA1 = 90;

let medi = 7
let frq = 75

if (aluno1>=medi && freqA1>=frq) {
console.log("AV 009 - ", "Aluno 1 Aprovado",
)}

else if(aluno1<=medi && freqA1<=frq) {
console.log("AV 009 - ", "Aluno 1 Reprovado",
)
}

/** ATIVIDADE 010 */

const emailCadastrado = "admin@sistema.com";
const senhaCadastrada = "123456";
let contaAtiva = false;

let emaill = "admin@sistema.com";
let senha = "123456";

  if (emaill===emailCadastrado && senha===senhaCadastrada && contaAtiva) {
    console.log("AV 010 - ", "Bem Vindo! a sua conta");
  }

  else {
    console.log("AV 010 - ", 'Email ou senha está errado')
  }



/** ATIVIDADE 011 */

let compra1 = 200;
let compra2 = 180
let compra3 = 210;

let premium1 = 1
let premium2 = 0
let premium3 = 1

let area1 = true

let desc = 200
let pro = 1

if (compra1>=desc && premium1===pro && area1===true) 
{console.log("AV 011 - ","Desconto aprovado");
}
  else{
  console.log("AV 011 - ","Sem desconto");
}

/** ATIVIDADE 012 */

let perfil = "admin"; 
let autenticado = true;
let bloqueado = false;

let sessaoValida = autenticado && !bloqueado;

let podeVisualizar = sessaoValida && (perfil === "admin" || perfil === "editor" || perfil === "leitor");
let podeEditar = sessaoValida && (perfil === "admin" || perfil === "editor");
let podeExcluir = sessaoValida && (perfil === "admin");

console.log("AV 012 - ", perfil, autenticado, bloqueado, podeVisualizar, podeEditar, podeExcluir );


/** ATIVIDADE 013 */

let cupom = "FULLSTACK20";
let compra = 200;
let ativo = true;
let jaUsou = false;

let autorizado = cupom === "FULLSTACK20" && compra >= 150 && ativo && !jaUsou;

let descont = 0;
if (autorizado) {
  descont = compra * 0.20;
}

let totalComDesconto = compra - descont;

console.log("AV 013 - ", "Autorizado:", autorizado, "Desconto:", descont, "Total com desconto:", totalComDesconto);

/** ATIVIDADE 14 */


let idad = 28;
let rendaMensal = 3500;
let valorEmprestimo = 12000;
let parcelas = 24;
let temRestricao = false;
let empregoFormal = true;
let rendaComprovada = true;


let valorParcela = valorEmprestimo / parcelas;
let limiteParcela = rendaMensal * 0.30;
let comprometimentoRenda = (valorParcela / rendaMensal) * 100;


let emprestimoAprovado =
  idad >= 18 &&
  idad <= 65 &&
  rendaMensal >= 2000 &&
  valorParcela <= limiteParcela &&
  !temRestricao &&
  (empregoFormal || rendaComprovada);

console.log("AV 014 - ", "Valor da parcela: R$", valorParcela.toFixed(2), "Valor máximo da parcela (30%): R$", limiteParcela.toFixed(2), "Comprometimento da renda:", comprometimentoRenda.toFixed(2) + "%", "Empréstimo aprovado:", emprestimoAprovado);

/** ATIVIDADE 015 */

// Dados iniciais
let precoUnitario = 120;
let quantidade = 3;
let estoqu = 10;
let percentualDesconto = 0.10;
let valorFrete = 25;
let saldoDisponivel = 400;

let autenticad = true;
let contaBloqueada = false;
let clientePremium = false;
let enderecoValido = true;
let pagamentoAutorizado = true;

let subtotal = precoUnitario * quantidade;
let valorDesconto = subtotal * percentualDesconto;
let subtotalComDesconto = subtotal - valorDesconto;

let freteGratis = subtotalComDesconto >= 300 || clientePremium;

let freteCobrado = valorFrete * (1 - freteGratis);

let totalSemFrete = subtotalComDesconto;
let totalComFrete = subtotalComDesconto + freteCobrado;

let estoqueSuficiente = quantidade > 0 && quantidade <= estoqu;
let saldoSuficiente = saldoDisponivel >= totalComFrete;

let pedidoPodeFinalizar =
  autenticado &&
  !contaBloqueada &&
  estoqueSuficiente &&
  enderecoValido &&
  pagamentoAutorizado &&
  saldoSuficiente;

console.log( "AV 015 - ", {
  subtotal, valorDesconto, subtotalComDesconto, freteGratis, freteCobrado, totalSemFrete, totalComFrete, pedidoPodeFinalizar
});