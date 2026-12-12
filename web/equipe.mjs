function converterPontos(valor) {
    if (String(valor).trim() === '') throw new Error('Informe a pontuação.');
    const pontos = Number(valor);
    if (!Number.isFinite(pontos) || pontos < 0) throw new Error('Informe uma pontuação válida.');
    return pontos;
}

export function criarEquipe(inicial = []) {
    const jogadores = inicial.map(jogador => ({ ...jogador }));
    let proximoId = jogadores.reduce((maior, jogador) => Math.max(maior, jogador.id), 0) + 1;

    function porId(id) {
        return jogadores.findIndex(jogador => jogador.id === id);
    }

    return {
        listar() {
            return jogadores.map(jogador => ({ ...jogador }));
        },

        cadastrar(nome, funcao, pontuacao) {
            const nomeLimpo = nome.trim();
            const funcaoLimpa = funcao.trim();
            if (!nomeLimpo || !funcaoLimpa) throw new Error('Informe o nome e a função.');
            const jogador = { id: proximoId, nome: nomeLimpo, funcao: funcaoLimpa, pontuacao: converterPontos(pontuacao) };
            jogadores.push(jogador);
            proximoId += 1;
            return { ...jogador };
        },

        buscar(nome) {
            const termo = nome.trim().toLocaleLowerCase('pt-BR');
            for (const jogador of jogadores) {
                if (jogador.nome.toLocaleLowerCase('pt-BR') === termo) return { ...jogador };
            }
            return undefined;
        },

        adicionarPontos(id, valor) {
            const indice = porId(id);
            if (indice < 0) throw new Error('Jogador não encontrado.');
            const jogador = jogadores[indice];
            jogador.pontuacao = converterPontos(jogador.pontuacao + converterPontos(valor));
            return { ...jogador };
        },

        excluir(id) {
            const indice = porId(id);
            if (indice < 0) throw new Error('Jogador não encontrado.');
            jogadores.splice(indice, 1);
        },

        media() {
            if (!jogadores.length) return null;
            return jogadores.reduce((media, jogador, indice) =>
                media + (jogador.pontuacao - media) / (indice + 1), 0);
        },
    };
}
