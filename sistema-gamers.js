const prompt = require("prompt-sync")();

function ficha(jogador) {
    return `${jogador.nome} | Função: ${jogador.funcao} | Pontuação: ${jogador.pontuacao}`;
}

function mostrarMenu() {
    console.log("\n------ SISTEMA DE GAMERS ------");
    console.log("1 - Cadastrar\n2 - Deletar\n3 - Mostrar Equipe\n4 - Cálculo da Média da Equipe");
    console.log("5 - Atualizar Pontos\n6 - Sair\n7 - Buscar jogador");
}

function executar(criarEquipe) {
    const equipe = criarEquipe();
    function selecionar(pergunta) {
        const jogador = equipe.buscar(prompt(pergunta));
        if (!jogador) throw new Error("Jogador não encontrado.");
        return jogador;
    }

    const acoes = {
        1() {
            const jogador = equipe.cadastrar(
                prompt("Digite o nome do jogador: "),
                prompt("Digite a função no time: "),
                prompt("Digite a pontuação: ")
            );
            console.log(`Jogador ${jogador.nome} cadastrado.`);
        },
        2() {
            const jogador = selecionar("Digite o nome a excluir: ");
            equipe.excluir(jogador.id);
            console.log("Jogador excluído.");
        },
        3() {
            const jogadores = equipe.listar();
            if (!jogadores.length) console.log("Nenhum jogador cadastrado!");
            jogadores.forEach((jogador, indice) => console.log(`${indice + 1}. ${ficha(jogador)}`));
        },
        4() {
            const media = equipe.media();
            console.log(media === null ? "Nenhum jogador cadastrado!" : `Média da equipe: ${media}`);
        },
        5() {
            const jogador = selecionar("Qual o nome do jogador que você quer atualizar? ");
            const atualizado = equipe.adicionarPontos(jogador.id, prompt("Quantos pontos ele ganhou? "));
            console.log(`${atualizado.nome} subiu para ${atualizado.pontuacao} pontos.`);
        },
        7() {
            console.log(ficha(selecionar("Digite o nome do jogador: ")));
        },
    };

    while (true) {
        mostrarMenu();
        const opcao = prompt("Digite sua opção: ");
        if (opcao === "6") break;
        try {
            const acao = Object.hasOwn(acoes, opcao) ? acoes[opcao] : undefined;
            if (acao) acao();
            else console.log("Opção inválida.");
        } catch (erro) {
            console.log(erro.message);
        }
    }
}

import("./web/equipe.mjs").then(({ criarEquipe }) => executar(criarEquipe)).catch(erro => {
    console.error(erro.message);
    process.exitCode = 1;
});
