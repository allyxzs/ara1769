import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demo } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";
test("demo numbers", () => {
  const r = demo();
  assert.ok(Math.abs(r.readiness - 75.9) < 0.2);
  assert.ok(Math.abs(r.winrate - 62.07) < 0.1);
  assert.equal(r.draftPct, 90);
  assert.equal(r.recommendation, "match_ready");
});
test("finish draft and comms bottleneck", () => {
  assert.equal(analyze({ roster: 4 }).recommendation, "finish_draft");
  assert.equal(analyze({ comms_score: 40 }).recommendation, "drill_comms");
});
test("clamps", () => {
  const r = analyze({ draft_picks: 99, avg_skill: 500 });
  assert.equal(r.hero.values[0], 5);
});
test("grafico deterministic palette", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("#facc15"));
});
