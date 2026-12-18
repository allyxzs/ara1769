import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";
test("i18n keys equal across en/pt/es", () => {
  const m = PAGE.match(/const I18N = (\{.*\});\nconst FIELDS/s);
  assert.ok(m);
  const dicts = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(dicts).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(dicts.pt).sort(), Object.keys(dicts.en).sort());
  assert.deepEqual(Object.keys(dicts.es).sort(), Object.keys(dicts.en).sort());
  assert.ok(PAGE.includes("localStorage"));
  assert.ok(PAGE.includes('data-lang="pt"'));
});
test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) {
      assert.ok(txt.includes(other), `${f} missing ${other}`);
    }
  }
});
