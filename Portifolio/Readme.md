## Portfólio pessoal

Portfólio de TI de **Keven** com os projetos feitos na disciplina de Desenvolvimento de Interface (ADS, CEUB). A mesma página foi construída de duas formas, para comparar um framework com as tecnologias nativas do navegador.

| Arquivo | Como foi feito |
|---|---|
| [Portfolio_TI_Tailwind_Alpine.html](./Portfolio_TI_Tailwind_Alpine.html) | Tailwind para a grade e Alpine para a busca e os filtros |
| [Portfolio_TI_HTML_CSS_JS.html](./Portfolio_TI_HTML_CSS_JS.html) | HTML5, CSS Grid e JavaScript puro |

As duas versões têm o mesmo visual, os mesmos oito projetos e as mesmas funções: busca por palavra-chave, filtro por categoria (botões), contagem de resultados e botão para limpar os filtros. A busca ignora acentos e letras maiúsculas.

### Como abrir

1. Baixe ou clone o repositório.
2. Abra um dos arquivos `.html` no navegador.

A versão Tailwind + Alpine precisa de internet para carregar as bibliotecas. A versão nativa funciona offline.

### Quem faz o quê

| Responsabilidade | Tailwind + Alpine | Tecnologias nativas |
|---|---|---|
| Estrutura | HTML define cabeçalho, filtros e a área de projetos. Os cartões nascem de um `<template x-for>`. | HTML define os mesmos elementos e já contém os cartões. |
| Layout | Classes `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` do Tailwind organizam os cartões. | CSS Grid com `@media` organiza os cartões. |
| Interação | Alpine liga o campo e os botões ao estado (`x-model`, `@click`) e recalcula a lista. | JavaScript escuta eventos e esconde cartões com `hidden`. |

As duas usam uma coluna abaixo de 768 px, duas a partir de 768 px e três a partir de 1.024 px.

### Testes

Executados no Chromium com Playwright em 08/12/2026. Resultado igual nas duas versões.

| Ação | Resultado esperado | Tailwind + Alpine | Nativo |
|---|---|---|---|
| Abrir a página | 8 projetos | 8 projetos | 8 projetos |
| Buscar `javascript` | 6 projetos | 6 projetos | 6 projetos |
| Buscar `media` (sem acento) e `média` | 2 projetos nos dois casos | 2 projetos | 2 projetos |
| Buscar `PAGINA` (maiúsculas, sem acento) | 3 projetos | 3 projetos | 3 projetos |
| Buscar `xyzzy` | Nenhum projeto encontrado | Nenhum projeto encontrado | Nenhum projeto encontrado |
| Categoria Aplicações | 4 projetos | 4 projetos | 4 projetos |
| Buscar `tailwind` com Aplicações | Nenhum projeto | Nenhum projeto | Nenhum projeto |
| Buscar `tailwind` com Frameworks | 1 projeto | 1 projeto | 1 projeto |
| Clicar em Limpar filtros | Busca vazia, Todas e 8 projetos | Igual ao esperado | Igual ao esperado |
| Largura de 360 / 800 / 1.280 px | 1 / 2 / 3 colunas | 1 / 2 / 3 colunas | 1 / 2 / 3 colunas |

### Fechamento

**1. Qual trecho organiza três cartões por linha em telas largas?**

- Tailwind + Alpine: a classe `lg:grid-cols-3` no `div#lista`.
- Nativo: a regra `@media (min-width: 1024px) { .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }`.

**2. Se o usuário escolher outra categoria, o que provoca a atualização?**

- Tailwind + Alpine: o `@click` muda o **estado** `categoria`. O getter `projetosVisiveis` é recalculado e o `x-for` redesenha os cartões.
- Nativo: o **evento** `click` do botão chama `atualizarProjetos()`, que percorre os cartões no **DOM**, altera o `hidden` de cada um e atualiza a contagem com `textContent`.

### Autor

Desenvolvido por Keven.
