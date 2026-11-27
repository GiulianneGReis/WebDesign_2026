# Aula 08 — JavaScript: Sintaxe, Variáveis e Estruturas

> Slides da aula: [slides.pdf](slides.pdf)

JavaScript é a linguagem que roda no navegador (*client side*) e dá interatividade às páginas: valida formulários, altera estilos, insere conteúdo dinamicamente e se comunica com servidores.

## Como incluir
- Dentro do HTML, com `<script>`;
- Em arquivo externo, com `<script src="script.js">` — **recomendado** em projetos maiores;
- Em atributos de evento, como `onclick` e `onblur`.

## Variáveis e tipos
- `let` tem escopo de **bloco**; `var` tem escopo de **função**; `const` não pode ser reatribuída.
- Nomes são *case sensitive* (`nome` ≠ `Nome`).
- Tipos: String, Number, Boolean, Undefined, Null, Object, Array, Symbol e BigInt. `typeof` mostra o tipo.

## Operadores
| Grupo | Operadores |
|---|---|
| Aritméticos | `+ - * / % ** ++ --` |
| Comparação | `==` (só valor), `===` (valor e tipo), `!=`, `!==`, `> < >= <=` |
| Lógicos | `&&` (E), `\|\|` (OU), `!` (NÃO) |
| Atribuição | `= += -= *= /= %=` |

## Estruturas
- **Condicionais:** `if`, `else if`, `else` e o ternário `cond ? a : b`.
- **Repetição:** `for`, `while`, `do...while`, com `break` e `continue`.
- **Funções:** `function somar(a, b) { return a + b; }` ou *arrow function* `const multiplicar = (a, b) => a * b;`.
- **Arrays:** `length`, `forEach`, `filter`.
- **Objetos:** propriedades, métodos e `this`.

## DOM (Document Object Model)
O DOM representa a página como uma árvore que o JavaScript pode alterar (o React usa um *Virtual DOM* para aplicar só as diferenças).
- Selecionar: `getElementById()`, `querySelector()`, `querySelectorAll()`.
- Alterar: `textContent`, `value`, `classList`, `createElement()`, `appendChild()`.
- Reagir: `addEventListener("click", ...)`.

## Atividade da aula
Projeto com `index.html`, `style.css` e `script.js` externos, pelo menos 5 funcionalidades em JS, `README.md` com 100+ linhas e versionamento no GitHub. Entrega em [`02-atividades/atividade-08-javascript`](../../02-atividades/atividade-08-javascript); exemplos em [`03-exemplos-praticos/04-javascript-fundamentos`](../../03-exemplos-praticos/04-javascript-fundamentos).
