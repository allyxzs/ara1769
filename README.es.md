# ARA 1769 — Planificador de Equipo de Esports

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Roles, draft y preparación de revisión para tu equipo de cinco.**

## Qué hace

Planificador de roles, drafts y revisión en esports — local y privado. Ingresa los números en la interfaz web o en un archivo JSON; el núcleo calcula el resumen, una recomendación y el gráfico — todo localmente, solo biblioteca estándar, cero dependencias.

## Demo (determinista, offline)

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

## Captura de la interfaz

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

```sh
./bin/ara1769 demo
./bin/ara1769 team exemplo/time.json
./bin/ara1769 grafico assets/grafico.svg
./bin/ara1769 serve   # http://127.0.0.1:17690
```

La interfaz es trilingüe (EN/PT/ES) con selector visible; el inglés es el predeterminado y la elección se guarda en localStorage.

## API

| Ruta | Descripción |
|---|---|
| `GET /` | Interfaz web trilingüe |
| `GET /api/health` | `{"ok":true,"agente":"ara1769","porta":17690}` |
| `GET /api/demo` | Resultado de la demo determinista |
| `POST /api/team` | JSON de entrada (ver `exemplo/time.json`) → JSON de resumen |

## Pruebas

```sh
make check   # pruebas + diff del gráfico determinista + demo + ejemplo
```

## Privacidad

El servidor escucha solo en `127.0.0.1:17690`. Sin red externa, sin CDN, sin telemetría; tus números nunca salen de esta máquina.

## Límites honestos

Habilidad y comunicación son autoevaluaciones; parches, mapas y drafts rivales quedan fuera de este planificador.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
