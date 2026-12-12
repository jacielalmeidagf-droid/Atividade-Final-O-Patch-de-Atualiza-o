# Sistema de Gamers

Atividade de lógica de programação do Programa Trilhas do Maranhão. O sistema roda no terminal e mantém em memória uma lista de jogadores com nome, função e pontuação.

## Funcionalidades

- Cadastrar e excluir jogadores.
- Listar os integrantes da equipe.
- Buscar um jogador pelo nome com busca linear.
- Calcular a média da pontuação.
- Adicionar pontos a um jogador cadastrado.

## Tecnologias

JavaScript, Node.js e `prompt-sync` para ler as entradas no terminal.

## Como executar

Instale o Node.js com npm. Na pasta do repositório, execute:

```bash
npm install --no-save --no-package-lock prompt-sync
node sistema-gamers.js
```

Escolha uma opção pelo número no menu. A opção **6** encerra o programa. A lista é reiniciada a cada execução.
