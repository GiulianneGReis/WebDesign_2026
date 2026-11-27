# Aula 05 — SEO com HTML

> Slides da aula: [slides.pdf](slides.pdf)

SEO (*Search Engine Optimization*) é o conjunto de técnicas que melhora o posicionamento de um site nos buscadores de forma **orgânica** — diferente dos links patrocinados, que custam caro e somem quando a campanha acaba.

## Como os buscadores funcionam
1. **Crawling (rastreamento):** robôs percorrem a web em busca de páginas novas ou atualizadas; um *sitemap* facilita o processo.
2. **Indexação:** o conteúdo é analisado (textos, imagens, vídeos, palavras-chave, títulos e tags) e classificado por tema.

## Fatores de posicionamento
Arquitetura do site, palavras-chave no título, autoridade da página e do domínio, responsividade, SSL/HTTPS, TrustRank, conteúdo único, URLs amigáveis e velocidade de carregamento. O **PageRank** (0 a 10) mede a autoridade pela quantidade e qualidade de links que apontam para a página.

## SEO no código HTML
| Onde | Boa prática |
|---|---|
| `<head>` | `<title>` único (até ~60 caracteres), `<meta name="description">` (até ~155), `<link rel="canonical">`, *viewport*, *favicon* e *manifest*. |
| `<html lang="pt-BR">` | Informa o idioma a buscadores e leitores de tela. |
| Tags semânticas | `<header>`, `<main>`, `<article>`, `<section>`, `<footer>` dão contexto à estrutura. |
| Títulos | Apenas um `<h1>`; `<h2>` e `<h3>` em ordem, sem pular níveis por estética. |
| Links | Textos descritivos (nada de "clique aqui"), *breadcrumbs* e links internos. |
| Imagens | `alt` descritivo e `width`/`height` definidos para não "pular" o layout. |
| Dados estruturados | JSON-LD (FAQ, Article, Product) para *rich results* e maior CTR. |
| Indexação | Permitir por padrão; `<meta name="robots" content="noindex, nofollow">` só onde necessário. |
| Acessibilidade | Rótulos claros, bom contraste e navegação por teclado também melhoram o SEO. |

## Atividade da aula
Página com no mínimo 200 linhas aplicando as técnicas de SEO, avaliada em uma ferramenta de PageRank e com o código comentado. Um exemplo de `<head>` otimizado está em [`03-exemplos-praticos/05-seo-no-head`](../../03-exemplos-praticos/05-seo-no-head).
