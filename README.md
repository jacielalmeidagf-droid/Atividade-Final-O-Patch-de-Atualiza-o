# Sistema de Gamers

[Abrir projeto na Netlify](https://neon-cactus-8cb908.netlify.app/)

Atividade de lógica de programação do Programa Trilhas. As versões para navegador e terminal compartilham as mesmas funções de cadastro, busca linear, atualização de pontos, exclusão e cálculo de média.

## Navegador

A página aceita cadastros individuais e guarda a equipe no navegador. Para executar localmente, sirva a pasta `web` por HTTP. Por exemplo, com Python instalado, execute na raiz do projeto:

```sh
python -m http.server 8000 --directory web --bind 127.0.0.1
```

Abra `http://127.0.0.1:8000/`.

## Terminal

Com Node.js e npm instalados, execute na raiz do projeto:

```sh
npm install --no-save --no-package-lock prompt-sync
node sistema-gamers.js
```

A opção **6** encerra o programa. A equipe do terminal fica em memória durante a execução.
