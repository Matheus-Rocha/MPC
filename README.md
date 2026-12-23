# Sequenciador de Beats

Sampler com sequenciador de beats que roda no navegador, no estilo de uma MPC. Toque os pads, monte um beat de 16 passos e recorte trechos dos seus próprios áudios.

**[Abrir a demo](https://matheus-rocha.github.io/MPC/)**

<!--
GIF: grave a tela, salve o arquivo em docs/demo.gif e troque este comentário por:
![Demonstração do Sequenciador de Beats](docs/demo.gif)
-->

_GIF de demonstração em breve._

## Funcionalidades

- **16 pads** que tocam pelo mouse ou pelo teclado.
- **Sequenciador de 16 passos** com play, stop e BPM de 60 a 180, ajustável com o beat tocando.
- **Chop:** abra um áudio, marque um trecho na forma de onda, ouça e envie para um pad.
- **Bumbo, caixa e hi-hat gerados por código**, sem arquivos de áudio de terceiros.

Os áudios que você abre são processados no próprio navegador e não são enviados a nenhum servidor.

## Como usar

As teclas seguem a posição dos pads na tela:

```text
1 2 3 4
Q W E R
A S D F
Z X C V
```

1. Marque passos na grade e clique em **Play**.
2. Clique em **Abrir áudio** e arraste sobre a onda para marcar um trecho.
3. Clique em **Enviar para um pad** e toque no pad que vai receber o trecho.
4. O pad ganha uma linha no sequenciador.

## Como rodar

Você precisa do [Node.js](https://nodejs.org/) 22.12 ou mais recente (versões 22, 24 ou 26 em diante).

Na pasta do projeto:

```bash
npm install
npm run dev
```

Depois, abra `http://localhost:5173`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm test` | Roda os testes |
| `npm run lint` | Procura erros comuns no código |
| `npm run build` | Gera a versão final em `dist/` |

## Como funciona

O áudio é separado do React. Os módulos em `src/audio/` cuidam do som e não dependem da interface, por isso a lógica pode ser testada sem navegador.

```text
src/
├── audio/            Motor de som, agendador, recorte e sons gerados
├── components/       Partes da tela
├── App.jsx           Estado principal
├── useSequencer.js   Ponte entre o agendador e o React
├── pads.js           Pads e teclas
├── pattern.js        Passos do beat
└── selection.js      Trecho marcado no áudio
```

**Ritmo preciso:** o `setInterval` do JavaScript pode atrasar. Aqui, ele só acorda o código a cada 25 ms. As notas dos próximos 100 ms são agendadas no relógio da Web Audio API, que é preciso.

## Limitações

- O beat e os chops não são salvos: recarregar a página apaga tudo.
- Os formatos de áudio aceitos dependem do navegador.

## Tecnologias

React, Vite, Web Audio API e Vitest.
