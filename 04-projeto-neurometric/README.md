# Projeto NeuroMetric — Cognitive Lab

Plataforma web **gratuita** de avaliação de habilidades cognitivas, desenvolvida como projeto da AC2 e da Avaliação Final da disciplina.

- **Site publicado:** https://neurometric-webdesign.vercel.app/
- **Código-fonte e histórico de versões:** https://github.com/GiulianneGReis/Neurometric

## Resumo
O teste reúne **34 questões** em oito habilidades cognitivas, com etapas de memória de trabalho, cronômetro por questão e geral, QI estimado, gráficos de desempenho (Chart.js) e revisão comentada de cada questão. Foi construído com HTML, CSS e JavaScript puros, sem servidor, banco de dados ou cadastro, e publicado na Vercel a partir do GitHub.

A fórmula do QI estimado dá 1 ponto por acerto, um bônus de rapidez de até 0,20 ponto e desconta 0,25 ponto por erro. O resultado foi calibrado com 22 participantes válidos (média de 56,4% e desvio-padrão de 17,2% dos pontos), e o desempenho máximo corresponde a um QI de 150. O índice é uma **estimativa educacional**, não um diagnóstico.

## Documentos
| Arquivo | Descrição |
|---|---|
| [`documentos/relatorio-final-AF.pdf`](documentos/relatorio-final-AF.pdf) | Relatório final (Avaliação Final) no padrão ABNT/Facens |
| [`documentos/apresentacao-AC2.pdf`](documentos/apresentacao-AC2.pdf) | Apresentação da AC2 |
| [`documentos/anexo-tecnico-AC2.pdf`](documentos/anexo-tecnico-AC2.pdf) | Anexo técnico com o código detalhado |
| [`documentos/questoes-e-resolucoes.pdf`](documentos/questoes-e-resolucoes.pdf) | As 34 questões com as resoluções |
| [`prototipos-stitch`](prototipos-stitch) | Telas prototipadas no Google Stitch e o sistema de design |
| [`dados/Formula_QI_NeuroMetric.xlsx`](dados/Formula_QI_NeuroMetric.xlsx) | Planilha da fórmula inicial do QI estimado |
| [`dados/Recalibracao_QI_NeuroMetric.xlsx`](dados/Recalibracao_QI_NeuroMetric.xlsx) | Recalibração com os resultados anônimos dos participantes |
| [`dados/banco_300_questoes_QI.json`](dados/banco_300_questoes_QI.json) | Banco de 300 questões da primeira versão do teste |
