# Aula 07 — CSS: Box Model e Flexbox

> Slides da aula: [slides.pdf](slides.pdf)

A aula tratou da gestão de projetos web (*backlog* e Scrum) e de duas ferramentas centrais de layout no CSS: o **Box Model** e o **Flexbox**.

## Gestão de projetos web
Sem planejamento aparecem tarefas esquecidas, requisitos confusos, retrabalho, conflitos no Git e atrasos. Com gestão, há responsabilidades claras, prioridades, entregas incrementais e acompanhamento do progresso.
- **Backlog:** lista priorizada de funcionalidades, melhorias e correções do produto.
- **Scrum:** *framework* ágil com entregas incrementais em *Sprints*, inspeção e adaptação frequentes. No NeuroMetric, o grupo usou o Trello com colunas de *backlog*, *sprint*, *doing* e *done*.

## Box Model
Todo elemento HTML é uma caixa com quatro camadas, de dentro para fora:
| Camada | Função |
|---|---|
| Content | Área do texto e das imagens |
| Padding | Espaço entre o conteúdo e a borda |
| Border | Linha que envolve padding e conteúdo |
| Margin | Espaço entre a borda e os outros elementos |

Controlar essas camadas evita sobreposições, organiza o espaçamento e torna o layout previsível.

## Flexbox
Módulo de layout **unidimensional** que organiza itens em linha ou coluna, distribuindo espaço e alinhamento automaticamente.
| Propriedade | Valores comuns |
|---|---|
| `display: flex` | Ativa o Flexbox no contêiner |
| `flex-direction` | `row`, `column` |
| `justify-content` | `flex-start`, `center`, `space-between`, `space-around` |
| `align-items` | `flex-start`, `center`, `flex-end` |
| `flex-wrap` | `wrap` permite quebrar linha |
| `gap` | Espaçamento entre os itens |

## Layouts responsivos
Adaptam o conteúdo a celular, tablet e desktop sem criar versões separadas, melhorando a usabilidade.

## Atividade da aula
20 elementos com valores em todas as camadas do Box Model, 20 propriedades de Flexbox, versionamento no GitHub (`index.html` > 400 e `style.css` > 300 linhas). Entrega em [`02-atividades/atividade-07-box-model-e-flexbox`](../../02-atividades/atividade-07-box-model-e-flexbox); exemplo em [`03-exemplos-praticos/03-css-box-model-e-flexbox`](../../03-exemplos-praticos/03-css-box-model-e-flexbox).
