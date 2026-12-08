# Desenvolvimento de Interface: Módulo JavaScript

Repositório com as atividades práticas da disciplina Desenvolvimento de Interface.

- **Estudante:** Keven dos Santos
- **Curso:** Análise e Desenvolvimento de Sistemas (CEUB)
- **Disciplina:** Desenvolvimento de Interface, Turma B
- **Professora:** Kadidja Valéria

## Sobre o projeto

O objetivo é construir interfaces web interativas usando HTML para a estrutura, CSS para a apresentação e JavaScript para o comportamento. Ao final, a mesma ideia é refeita com um framework (Tailwind CSS e Alpine.js).

## Aula 01: Introdução, variáveis e operadores

### Conteúdos

- Papel do HTML, CSS e JavaScript
- Variáveis com `let` e `const`
- Tipos de dados: String, Number, Boolean, Undefined e Null
- Operadores aritméticos, de atribuição, de comparação e lógicos
- Uso de `console.log()` e `typeof`

### Atividades

- **Cadastro simples de usuário:** armazena e exibe dados no console.
- **Calculadora de operações:** soma, subtração, multiplicação e divisão, com bloqueio de divisão por zero.
- **Calculadora de média:** média de três notas, com validação de campos vazios e de notas entre 0 e 10.

## Aula 02: Entrada de dados, DOM e condicionais

### Conteúdos

- Localização de elementos com `getElementById()`
- Leitura de campos com `.value` e conversão com `Number()`
- Eventos de clique com `addEventListener()`
- Estruturas condicionais `if`, `else if` e `else`
- Operadores lógicos e validação de entradas

### Atividades

- **Verificador de idade:** valida a idade e informa se a pessoa é maior ou menor de idade, com quantos anos faltam para os 18.
- **Calculadora de média e situação:** média igual ou superior a 6 resulta em Aprovado; abaixo disso, Recuperação. Aponta qual nota está vazia ou inválida.
- **Exercícios de fixação:** par ou ímpar, desconto, acesso, saudação no DOM, classificação de temperatura e desafio de validação.

## Aula 03: DOM, eventos e projeto integrador

### Conteúdos

- Seleção de elementos com `querySelector()`
- Alteração de texto com `textContent`
- Eventos de clique
- Validação com `some()` e `Number.isNaN()`
- Organização do código em funções
- Testes e documentação

### Projeto: calculadora de média (Boletim rápido)

A aplicação recebe o nome do estudante e três notas, valida os dados, calcula a média e mostra a situação na própria página.

| Média | Situação |
|---|---|
| 7 ou mais | Aprovado |
| De 5 até menos de 7 | Recuperação |
| Menos de 5 | Reprovado |

Os testes do projeto são registrados no arquivo `registro-de-testes.md`.

## Páginas extras

- **Primeira_Pagina_HTML:** página "Web por dentro", feita só com HTML e CSS.
- **Framework_Tailwind_Alpine:** calculadora de média ponderada com Tailwind CSS e Alpine.js.
- **Portfolio:** portfólio de TI em duas versões, uma com Tailwind + Alpine e outra com HTML, CSS e JavaScript puro.

## Estrutura do repositório

```text
.
├── Aula01_Javascript/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── evidencias/
├── Aula02_Javascript/
│   ├── estilo.css
│   ├── Lab01_Verificador_Idade/
│   │   ├── index.html
│   │   └── script.js
│   ├── Lab02_Media_Situacao/
│   │   ├── index.html
│   │   └── script.js
│   └── Exercicios_Fixacao/
│       ├── index.html
│       └── script.js
├── Aula03_Calculadora_Media/
│   ├── index.html
│   ├── estilo.css
│   ├── script.js
│   └── evidencias/
│       └── registro-de-testes.md
├── Primeira_Pagina_HTML/
│   └── index.html
├── Framework_Tailwind_Alpine/
│   ├── index.html
│   └── Readme.md
├── Portfolio/
│   ├── Portfolio_TI_Tailwind_Alpine.html
│   ├── Portfolio_TI_HTML_CSS_JS.html
│   └── Readme.md
└── README.md
```

## Tecnologias e ferramentas

- HTML5
- CSS3
- JavaScript
- Tailwind CSS e Alpine.js
- Git e GitHub
- Visual Studio Code

## Como executar

1. Faça o download ou clone este repositório.
2. Abra a pasta da atividade desejada.
3. Abra o arquivo `index.html` no navegador ou use o Live Server.
4. Para acompanhar mensagens e erros, pressione F12 e acesse a aba Console.
5. A pasta `Framework_Tailwind_Alpine` e a versão Tailwind do portfólio precisam de internet para carregar as bibliotecas.

## Aprendizados

Nestas aulas, o foco foi evoluir dos fundamentos da linguagem até uma aplicação que recebe dados, valida, calcula e responde ao usuário, e depois comparar esse caminho com o uso de um framework.
