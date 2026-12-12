import { criarEquipe } from './equipe.mjs';

const chave = 'trilhas.sistema-gamers.v1';
const formato = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });
const cadastro = document.querySelector('#cadastro');
const busca = document.querySelector('#busca');
const aviso = document.querySelector('#aviso');
const plantel = document.querySelector('#plantel');
const modelo = document.querySelector('#modelo-jogador');
const media = document.querySelector('#media');
const vazio = document.querySelector('#vazio');

function carregar() {
    try {
        const itens = JSON.parse(localStorage.getItem(chave) ?? '[]');
        if (!Array.isArray(itens)) return [];
        return itens.filter(item => item && Number.isSafeInteger(item.id) && item.id > 0
            && typeof item.nome === 'string' && typeof item.funcao === 'string'
            && Number.isFinite(item.pontuacao) && item.pontuacao >= 0);
    } catch {
        return [];
    }
}

let equipe = criarEquipe(carregar());
let termo = '';

function alterar(operacao, mensagem) {
    const nova = criarEquipe(equipe.listar());
    try {
        operacao(nova);
        localStorage.setItem(chave, JSON.stringify(nova.listar()));
        equipe = nova;
        aviso.textContent = mensagem;
        mostrar();
        return true;
    } catch (erro) {
        aviso.textContent = erro instanceof Error ? erro.message : 'Não foi possível salvar.';
        return false;
    }
}

function criarCartao(jogador) {
    const card = modelo.content.firstElementChild.cloneNode(true);
    card.querySelector('h3').textContent = jogador.nome;
    card.querySelector('.dados').textContent = `${jogador.funcao} · ${formato.format(jogador.pontuacao)} pontos`;
    card.querySelector('form').addEventListener('submit', (evento) => {
        evento.preventDefault();
        const valor = new FormData(evento.currentTarget).get('pontos');
        alterar(nova => nova.adicionarPontos(jogador.id, valor), `Pontuação de ${jogador.nome} atualizada.`);
    });
    const remover = card.querySelector('.remover');
    remover.setAttribute('aria-label', `Remover ${jogador.nome}`);
    remover.addEventListener('click', () =>
        alterar(nova => nova.excluir(jogador.id), `${jogador.nome} saiu da equipe.`));
    return card;
}

function mostrar() {
    const encontrado = termo ? equipe.buscar(termo) : undefined;
    const visiveis = termo ? (encontrado ? [encontrado] : []) : equipe.listar();
    const mediaEquipe = equipe.media();
    media.textContent = mediaEquipe === null ? '—' : formato.format(mediaEquipe);
    vazio.hidden = visiveis.length > 0;
    vazio.textContent = termo ? 'Jogador não encontrado.' : 'Cadastre um jogador para começar.';
    plantel.replaceChildren(...visiveis.map(criarCartao));
}

cadastro.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const valores = new FormData(cadastro);
    if (alterar(nova => nova.cadastrar(valores.get('nome'), valores.get('funcao'), valores.get('pontuacao')), 'Jogador cadastrado.')) {
        cadastro.reset();
        cadastro.querySelector('input').focus();
    }
});
busca.addEventListener('submit', (evento) => {
    evento.preventDefault();
    termo = String(new FormData(busca).get('nome')).trim();
    mostrar();
});
busca.addEventListener('reset', () => {
    termo = '';
    mostrar();
});

mostrar();
