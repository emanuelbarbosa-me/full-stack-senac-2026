/** 
function boavindas(nome) {
    console.log("Boa Noite! ", nome)
}

boavindas("Emanuel")


function celsiusParaFarenhenhei(c){
   let f = c*1.8 +32
    return f
}

console.log(celsiusParaFarenhenhei(32))
console.log(celsiusParaFarenhenhei(0))
*/

function calcularMedia(n1, n2, n3) {
    const media = (n1 + n2 + n3) / 3;
    return media;
}

function verificarAprovacao(media) {
    if (media > 7) {
        return "Aprovado";
    } else if (media >= 5) {
        return "Recuperação";
    } else {
        return "Reprovado";
    }
}

// Exemplo de uso:
const resultadoMedia = calcularMedia(8, 7, 6);
const status = verificarAprovacao(resultadoMedia);

console.log(`Média: ${resultadoMedia.toFixed(1)} - Status: ${status}`);