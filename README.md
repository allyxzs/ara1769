# ARA 1769 — Esports Team Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Roles, draft and review readiness for your five-stack.**

## What it does

Esports roles, drafts and review planner — local and private. Enter the numbers in the web UI or a JSON file; the core computes the summary, a recommendation and the chart — all locally, standard library only, zero dependencies.

## Demo (deterministic, offline)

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

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run

```sh
./bin/ara1769 demo
./bin/ara1769 team exemplo/time.json
./bin/ara1769 grafico assets/grafico.svg
./bin/ara1769 serve   # http://127.0.0.1:17690
```

The interface is trilingual (EN/PT/ES) with a visible selector; English is the default and the choice is saved in localStorage.

## API

| Route | Description |
|---|---|
| `GET /` | Trilingual web UI |
| `GET /api/health` | `{"ok":true,"agente":"ara1769","porta":17690}` |
| `GET /api/demo` | Deterministic demo result |
| `POST /api/team` | JSON input (see `exemplo/time.json`) → summary JSON |

## Tests

```sh
make check   # tests + deterministic chart diff + demo + example
```

## Privacy

The server binds only to `127.0.0.1:17690`. No external network, no CDN, no telemetry; your numbers never leave this machine.

## Honest limits

Skill and communication scores are self-assessments; patch changes, maps and opponent drafts are outside this planner.

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
