# Aula 04 — Mídias em HTML

> Slides da aula: [slides.pdf](slides.pdf)

A aula mostrou como inserir imagens, vídeos e áudios, além de formulários, links, listas, tabelas e o uso de `id`, `class` e `<div>`.

## Mídias
| Elemento | Exemplo | Observações |
|---|---|---|
| Imagem | `<img src="foto.png" alt="Descrição" width="200">` | `src` e `alt` são obrigatórios. Definindo só a largura ou só a altura, a outra se ajusta proporcionalmente. |
| Vídeo | `<video src="video.mp4" controls></video>` | `controls` mostra play, pausa, volume e barra de progresso; `poster` define a imagem de capa. |
| Áudio | `<audio controls><source src="a.mp3" type="audio/mpeg"><source src="a.ogg" type="audio/ogg">Seu navegador não suporta áudio.</audio>` | Várias fontes garantem compatibilidade entre navegadores. |

## Formulários
```html
<form action="processar.php" method="post">
  <label for="nome">Nome:</label>
  <input type="text" id="nome" name="nome" required>
  <label for="email">E-mail:</label>
  <input type="email" id="email" name="email" required>
  <textarea id="mensagem" name="mensagem"></textarea>
  <input type="submit" value="Enviar">
</form>
```

## Links, listas e tabelas
- Links com `<a href="...">`; podem envolver imagens ou títulos e abrir em nova aba com `target="_blank"`.
- Listas ordenadas `<ol>` e não ordenadas `<ul>`, com itens `<li>`.
- Tabelas: `<table>` → `<thead>`/`<tbody>` → `<tr>` (linhas) → `<th>`/`<td>` (células).

## `id`, `class` e `<div>`
- `id` identifica **um único** elemento da página; `class` agrupa **vários** elementos com o mesmo estilo.
- `<div>` é um contêiner genérico, sem significado semântico, usado para agrupar e estilizar.

## Atividade da aula
Página com 3 imagens, vídeo, áudio com duas fontes, formulário, três tipos de link, listas, tabela, `id`/`class` e `<div>`. Entrega em [`02-atividades/atividade-04-midias-html`](../../02-atividades/atividade-04-midias-html).
