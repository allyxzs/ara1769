// Esports core: roster, draft completeness, comms and readiness score.
export interface Input { roster: number; avg_skill: number; comms_score: number; draft_picks: number; draft_bans: number; wins: number; losses: number; }
export const DEMO: Input = { roster: 5, avg_skill: 72, comms_score: 64, draft_picks: 5, draft_bans: 4, wins: 18, losses: 11 };
const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, Number(v) || 0));
export function analyze(data: Partial<Input> = {}) {
  const d: Input = { ...DEMO, ...data };
  const roster = clamp(d.roster, 0, 5);
  const skill = clamp(d.avg_skill, 0, 100);
  const comms = clamp(d.comms_score, 0, 100);
  const picks = clamp(d.draft_picks, 0, 5);
  const bans = clamp(d.draft_bans, 0, 5);
  const wins = clamp(d.wins, 0, 10000);
  const losses = clamp(d.losses, 0, 10000);
  const games = wins + losses;
  const winrate = games > 0 ? (wins / games) * 100 : 0;
  const draftPct = ((picks + bans) / 10) * 100;
  const readiness = skill * 0.35 + comms * 0.25 + (roster / 5) * 15 + draftPct * 0.15 + winrate * 0.10;
  let recommendation = "drill_comms";
  if (roster < 5 || picks < 4) recommendation = "finish_draft";
  else if (comms < 60) recommendation = "drill_comms";
  else if (winrate < 45) recommendation = "review_losses";
  else if (readiness >= 75) recommendation = "match_ready";
  return {
    metrics: [
      { k: "readiness", v: `${readiness.toFixed(0)}` },
      { k: "winrate", v: `${winrate.toFixed(0)}%` },
      { k: "draft_pct", v: `${draftPct.toFixed(0)}%` },
      { k: "comms_score_out", v: `${comms.toFixed(0)}` },
    ],
    rows: [
      { k: "roster_out", v: `${roster.toFixed(0)}/5` },
      { k: "picks_out", v: `${picks.toFixed(0)}/5` },
      { k: "bans_out", v: `${bans.toFixed(0)}/5` },
      { k: "games_out", v: `${games.toFixed(0)}` },
      { k: "recommendation", v: "@rec_" + recommendation },
    ],
    hero: { values: [picks, bans], labels: ["Picks", "Bans"] },
    readiness, winrate, draftPct, recommendation,
  };
}
export const demo = () => analyze(DEMO);
