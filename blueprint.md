# Blueprint: BioQuiz

## Visão Geral

O BioQuiz é um jogo online interativo e gamificado, projetado como uma ferramenta educacional para estudantes do Ensino Médio. O objetivo é facilitar a revisão do conhecimento em Biologia através de desafios dinâmicos, recompensas e um formato interativo.

## Estrutura e Design

- **Página Inicial:** Boas-vindas, botão de início e um botão para a **Tela de Conquistas**.
- **Seleção de Matéria e Dificuldade:** Telas para o jogador escolher o desafio.
- **Tela de Conquistas:** Uma nova tela para exibir as medalhas e conquistas desbloqueadas pelo jogador.
- **Tela do Quiz:** A tela principal do jogo, com cronômetro e power-ups.
- **Tela Final:** Mostra a pontuação e a animação do mascote.
- **Design Moderno:** Cores vibrantes, fontes legíveis, layout responsivo, mascote animado (🧬).

## Funcionalidades e Mecânica (Plano Completo)

1.  **Navegação entre Telas:** Navegação intuitiva entre todas as telas do jogo.
2.  **Seleção de Desafio:** O jogador seleciona ano, matéria e nível de dificuldade.
3.  **Perguntas Aleatórias:** A ordem das perguntas é embaralhada a cada nova rodada.
4.  **Modo Contra o Relógio:** Cada pergunta tem um tempo limite.
5.  **Power-ups:** Ajudas disponíveis ("50/50", "Pular Pergunta").
6.  **Sistema de Pontuação:** O jogador ganha pontos por respostas corretas.
7.  **Sistema de Conquistas:** O jogador desbloqueia medalhas ao completar desafios específicos (ex: "Acertar tudo em Genética", "Completar um quiz em tempo recorde"). O progresso é salvo no navegador.
8.  **Animação de Progresso:** A tela final exibe a barra de progresso e a animação do mascote.

## Plano de Implementação Atual

**Objetivo:** Implementar a funcionalidade básica do Quiz.

1.  **Estruturar o `index.html`:**
    *   Adicionar a `tela-conquistas` e o botão correspondente na tela inicial.
    *   Incluir um contêiner para o mascote e a barra de progresso na tela final.
    *   Adicionar o link para o arquivo `main.js`.
2.  **Estilizar a Interface (`style.css`):**
    *   Implementar um design moderno e responsivo com tema de biologia.
    *   Garantir que apenas uma tela seja exibida por vez.
    *   Estilizar os botões, telas e a área do quiz.
    *   Adicionar animações sutis para uma melhor experiência do usuário.
3.  **Implementar a Lógica do Jogo (`main.js`):**
    *   Criar um banco de perguntas de biologia.
    *   Desenvolver a função `abrirTela` para gerenciar a navegação.
    *   Criar a função `iniciarJogo` para carregar as perguntas.
    *   Implementar a função `responder` para verificar a resposta do usuário, atualizar a pontuação e avançar para a próxima pergunta.
    *   Mostrar o resultado final na `tela-final` quando o quiz terminar.
    *   Adicionar a lógica para salvar o progresso das conquistas no `localStorage`.
    *   Criar a função `verificarConquistas` para ser chamada no final de cada rodada.
    *   Implementar a função `exibirConquistas` para mostrar o status (bloqueada/desbloqueada) na `tela-conquistas`.
