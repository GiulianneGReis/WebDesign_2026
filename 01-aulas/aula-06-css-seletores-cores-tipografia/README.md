# Aula 06 — CSS: Seletores, Cores, Tipografia e Layouts Básicos

> Slides da aula: [slides.pdf](slides.pdf)

A aula apresentou as regras do projeto da disciplina, as etapas de *benchmarking* e prototipação e os fundamentos do CSS.

## Regras de negócio do projeto
Pelo menos 5 páginas interligadas, 20 mídias, menu interativo, 10 funcionalidades, 30 estilizações diferentes, layout responsivo, 30 *commits* no GitHub, `README.md` e *deploy*.

## Benchmarking e prototipação
- **Benchmarking:** analisar soluções existentes para conhecer o mercado, comparar funcionalidades, identificar padrões de interface e evitar erros já conhecidos.
- **Prototipação:** visualizar e validar a interface antes de programar. Ferramentas citadas: plugins do Figma (html.to.design, Musho.ai) e IA, como o **Stitch** do Google — usado no projeto NeuroMetric.

## Sintaxe do CSS
```css
seletor { propriedade: valor; }
body { background-color: #FF0000; }
```

## Formas de aplicar o CSS
| Forma | Como | Quando usar |
|---|---|---|
| In-line | `<p style="color: red;">` | Testes e ajustes pontuais |
| Interno | `<style>` dentro do `<head>` | Estilos de uma única página |
| Externo | `<link rel="stylesheet" href="style.css">` | **Recomendado**: organiza e reaproveita o estilo em várias páginas |

## Propriedades principais
`color`, `background-color`, `font-family`, `font-size` (px, em, rem, %), `margin` (espaço externo), `padding` (espaço interno), `border`, `width`/`height`, `display` (block, inline, flex), `position` (static, relative, absolute, fixed) com `top`/`right`/`bottom`/`left` e `text-align`. Referência completa: [MDN](https://developer.mozilla.org/).

## Classes e IDs
- `.classe { }` aplica o mesmo estilo a vários elementos.
- `#id { }` estiliza um elemento único e também serve para âncoras e JavaScript.

## Atividade da aula
Projeto com CSS externo, todas as propriedades vistas e mais 10 adicionais, versionado no GitHub (`index.html` > 300 linhas e `style.css` > 200 linhas). Entrega em [`02-atividades/atividade-06-css-externo-git-github`](../../02-atividades/atividade-06-css-externo-git-github).
