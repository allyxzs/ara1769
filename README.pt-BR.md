# ARA 1769 — Planejador de Time de Esports

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Funções, draft e prontidão de revisão para o seu time de cinco.**

## O que faz

Planejador de funções, drafts e revisão em esports — local e privado. Informe os números na interface web ou num arquivo JSON; o núcleo calcula o resumo, uma recomendação e o gráfico — tudo localmente, só biblioteca padrão, zero dependências.

## Demo (determinística, offline)

```text
readiness 76
winrate 62%
draft_pct 90%
comms_score_out 64
roster_out 5/5
picks_out 5/5
bans_out 4/5
games_out 29
recommendation @rec_match_ready
```

## Print da interface

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

```sh
./bin/ara1769 demo
./bin/ara1769 team exemplo/time.json
./bin/ara1769 grafico assets/grafico.svg
./bin/ara1769 serve   # http://127.0.0.1:17690
```

A interface é trilíngue (EN/PT/ES) com seletor visível; inglês é o padrão e a escolha fica salva em localStorage.

## API

| Rota | Descrição |
|---|---|
| `GET /` | Interface web trilíngue |
| `GET /api/health` | `{"ok":true,"agente":"ara1769","porta":17690}` |
| `GET /api/demo` | Resultado da demo determinística |
| `POST /api/team` | JSON de entrada (veja `exemplo/time.json`) → JSON de resumo |

## Testes

```sh
make check   # testes + diff do gráfico determinístico + demo + exemplo
```

## Privacidade

O servidor escuta só em `127.0.0.1:17690`. Sem rede externa, sem CDN, sem telemetria; seus números nunca saem desta máquina.

## Limites honestos

Habilidade e comunicação são autoavaliações; patches, mapas e drafts adversários ficam fora deste planejador.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
