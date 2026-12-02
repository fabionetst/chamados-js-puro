# 🛠️ Sistema de Chamados de TI (JavaScript Puro)

Aplicação web front-end para registro e visualização de chamados técnicos, desenvolvida com **HTML5, CSS3 e JavaScript (ES6+)** sem dependência de bibliotecas ou frameworks externos.

## ✨ Funcionalidades
- **Abertura de Chamados:** Formulário para cadastro de incidentes com título e nível de prioridade (`BAIXA`, `MÉDIA`, `ALTA`).
- **Listagem Dinâmica:** Exibição imediata dos chamados registrados com identificador único, título, prioridade e status inicial (`ABERTO`).
- **Contador em Tempo Real:** Atualização automática da quantidade total de chamados abertos na tela.

## 🛠️ Tecnologias e Conceitos Aplicados
- **HTML5 Semântico:** Estruturação de formulário, campos de entrada e área de exibição.
- **CSS3:** Estilização de layout em cards, sombras (`box-shadow`) e controle de dimensões (`box-sizing: border-box`).
- **JavaScript (ES6+):**
  - Manipulação do DOM (`getElementById`, `innerHTML`, `textContent`).
  - Controle de eventos de formulário (`addEventListener`, `preventDefault`).
  - Transformação de arrays com `.map()`, Template Strings e `.join('')` para renderização dinâmica.

## 📂 Estrutura do Projeto
```text
chamados-js-puro/
├── index.html      # Estrutura da interface e estilos CSS
├── app.js          # Lógica da aplicação e manipulação do DOM
├── .gitignore      # Arquivos ignorados pelo controle de versão
└── README.md       # Documentação do projeto