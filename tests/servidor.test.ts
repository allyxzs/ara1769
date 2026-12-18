import { test } from "node:test";
import assert from "node:assert/strict";
import { health, makeServer } from "../src/servidor.ts";
test("health shape", () => {
  assert.deepEqual(health(), { ok: true, agente: "ara1769", porta: 17690 });
});
test("server health and post", async () => {
  const srv = makeServer();
  await new Promise<void>((resolve) => srv.listen(0, "127.0.0.1", resolve));
  const addr = srv.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const h = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.equal(h.ok, true);
    const r = await (await fetch(`http://127.0.0.1:${port}/api/team`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: "{}",
    })).json();
    assert.equal(r.metrics.length, 4);
  } finally { srv.close(); }
});
