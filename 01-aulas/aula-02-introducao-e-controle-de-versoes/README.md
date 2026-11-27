# Aula 02 — Introdução a Web Design e Controle de Versões

> Slides da aula: [slides.pdf](slides.pdf)

A aula apresentou o versionamento de software, o Git, o GitHub e o *deploy* na Vercel — a base de como todos os projetos da disciplina foram organizados e publicados.

## Versionamento
Versionamento é atribuir um identificador único a cada versão de um documento ou software. Sem ele surgem os problemas clássicos: arquivos como `versao_final_agora_sim2.zip`, conflitos entre desenvolvedores, código perdido e nenhum histórico do que mudou.

## Versionamento Semântico (SemVer)
As versões seguem o padrão **MAJOR.MINOR.PATCH** (ex.: `2.1.3`):
- **MAJOR** — mudanças incompatíveis com versões anteriores;
- **MINOR** — novas funcionalidades compatíveis;
- **PATCH** — correções de *bugs*.

Exemplo: `1.0.0` primeira versão estável → `1.1.0` nova funcionalidade → `1.1.1` correção → `2.0.0` mudança incompatível.

### Classificação das alterações
| Tipo | Significado |
|---|---|
| Bug Fix | Correção de erros no código |
| New Feature | Nova funcionalidade |
| Feature Enhancement | Melhoria de uma funcionalidade existente |
| Refactoring | Reorganização do código, sem mudar o comportamento |
| Performance | Otimização de velocidade e eficiência |
| Security Patch | Correção de vulnerabilidade |
| Dependency Update | Atualização de bibliotecas e *frameworks* |
| Adding Tests | Inclusão de testes automatizados |

> Este repositório usa esse padrão em todos os *commits*: `X.Y.Z - Classificação: descrição`.

## Git e GitHub
- **Git** é o sistema de controle de versão: registra o histórico e permite restaurar versões.
- **GitHub** hospeda os repositórios na nuvem e facilita o trabalho em equipe.
- No VS Code: criar a pasta com `index.html`, `style.css` e `script.js` → aba **Controle de Código-Fonte** → **Inicializar Repositório** → mensagem → **Confirmar (Commit)** → **Publicar Branch**.

## Tags
Marcadores de pontos importantes do histórico (ex.: versões estáveis). Podem ser leves (só um nome) ou anotadas (com autor, data e mensagem).
```bash
git tag            # lista as tags
git tag 1.0.0      # cria uma tag
git push origin 1.0.0
```

## Deploy com a Vercel
*Deploy* é colocar a aplicação em produção. A Vercel publica sites estáticos e aplicações modernas, conecta-se ao GitHub e faz um novo *deploy* automático a cada *push*, com possibilidade de *rollback*.
