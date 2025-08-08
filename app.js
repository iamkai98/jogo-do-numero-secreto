let numeroLimite = 10;
let numeroAleatorio = gerarNumeroAleatorio();
let qtdTentativas = 1;
function exibirTextoNaTela (tag,texto){
    let campo = document.querySelector (tag);
    campo.innerHTML = texto; 
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}
function mensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do numero secreto');
    exibirTextoNaTela('p','Escolha um numero de 1 a 10');
}

mensagemInicial();

function verificarChute(){
    let chute = document.querySelector('input').value;
    if (chute == numeroAleatorio){
        exibirTextoNaTela('h1','Você acertou!');
        let palavraTentativa = qtdTentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativa = `Você descobriu o número secreto com ${qtdTentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');// ativa o botão
        
    }else{
        if(chute > numeroAleatorio){
            exibirTextoNaTela ('p','O seu chute é maior que o número aleatório.');
        }
        else{
            exibirTextoNaTela('p','O seu chute é menor que o número aleatório.');
        }
        qtdTentativas++;
        limparCampo();
    }

}
function gerarNumeroAleatorio(){
    return numeroEscolhido = Math.floor(Math.random() * 10) + 1;
}
function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}
function reiniciarJogo(){
    numeroAleatorio = gerarNumeroAleatorio();
    limparCampo();
    qtdTentativas = 1;
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true); // desativa o botão novamente
}