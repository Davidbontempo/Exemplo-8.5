const botaoTema = document.getElementById("botaoTema")

// Função para aplicar o tema no HTML e atualizar o botão
function aplicarTema(tema) {
    if (tema === "dark") {
        document.body.classList.add("dark");
        botaoTema.textContent = "Tema claro";
    } else {
        document.body.classList.remove("dark");
        botaoTema.textContent = "Tema escuro";
    }
}

// 1. Executa ao carregar a página: busca o tema salvo ou usa "light" como padrão
const temaSalvo = localStorage.getItem("tema") || "light";
aplicarTema(temaSalvo);

// 2. Executa ao clicar no botão: alterna o tema
botaoTema.addEventListener("click", () => {
    const temaAtual = localStorage.getItem("tema") || "light";
    const novoTema = temaAtual === "dark" ? "light" : "dark";
    
    // Salva a nova preferência
    localStorage.setItem("tema", novoTema);
    
    // Aplica visualmente
    aplicarTema(novoTema);
});

document.addEventListener('DOMContentLoaded', () => {
    //Verificar se tem tema salvo
    const temaSalvo = localStorage.getItem("tema");

    //Se for dark, adiciona a classe e altera o botão
    if(temaSalvo === "dark"){
        document.body.classList.add("dark");
        botaoTema.textContent = "Tema claro";
    }else{
        //Caso contrário é light e o botão deve ser para mudar para dark
        botaoTema.textContent = "Tema escuro";
    }
})
