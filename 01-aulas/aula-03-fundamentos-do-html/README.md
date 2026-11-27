# Aula 03 — Fundamentos do HTML

> Slides da aula: [slides.pdf](slides.pdf)

HTML, CSS e JavaScript se complementam: o **HTML** dá a estrutura, o **CSS** cuida da aparência e o **JavaScript** adiciona interatividade. Esta aula detalhou o HTML e o HTML5.

## Conceitos
- **HTML (HyperText Markup Language)** é uma linguagem de marcação: usa *tags* para organizar textos, imagens, links e tabelas.
- O **HTML5** trouxe tags semânticas, melhor integração com CSS/JS e um padrão universal para as tags.
- Anatomia de uma tag: `<p>` (abertura) + conteúdo + `</p>` (fechamento). Alguns elementos não têm conteúdo, como `<img>` e `<br>`.
- **Atributos** dão informações extras: `<a href="...">`, `<img src="..." alt="...">`.

## Estrutura básica
```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Título da Página</title>
</head>
<body>
  <!-- conteúdo visível -->
</body>
</html>
```

## Tags semânticas
| Tag | Uso |
|---|---|
| `<header>` | Cabeçalho da página ou seção |
| `<nav>` | Menu de navegação |
| `<section>` | Seção temática que agrupa conteúdo relacionado |
| `<article>` | Conteúdo independente, que faz sentido sozinho |
| `<aside>` | Conteúdo lateral, relacionado mas fora do fluxo principal |
| `<footer>` | Rodapé |

## Texto
- Títulos `<h1>`–`<h6>` em ordem de importância (um único `<h1>` por página).
- Parágrafo `<p>` e quebra de linha `<br>`.
- Formatação: `<b>`/`<strong>`, `<i>`/`<em>`, `<sub>`, `<sup>`.
- Tags como `<font>`, `<center>`, `<u>` e `<s>` e o atributo `align` estão **obsoletos no HTML5** — o certo é usar CSS (`text-align`, `text-decoration`, `color`, `font-size`).
- Comentários: `<!-- comentário -->`.

## Atividade da aula
Montar uma página de blog com cabeçalho e títulos `<h1>`–`<h6>`, menu com âncoras, seção de posts, parágrafos formatados, texto centralizado e justificado, `<aside>` e rodapé, comentando todo o código. Entrega em [`02-atividades/atividade-03-fundamentos-html`](../../02-atividades/atividade-03-fundamentos-html).
