// CLI for ARA 1769: demo | team <file.json> | grafico [out.svg] | serve | --version
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const raw = process.argv.slice(2);
const args: string[] = [];
for (let i = 0; i < raw.length; i++) {
  if (raw[i] === "--lang") { i++; continue; }
  args.push(raw[i]);
}
function printReport(r: ReturnType<typeof demo>): void {
  for (const m of r.metrics) console.log(m.k, m.v);
  for (const row of r.rows) console.log(row.k, row.v);
}
const cmd = args[0];
if (cmd === "--version" || cmd === "version") console.log("ara1769 1.0.0");
else if (cmd === "demo") printReport(demo());
else if (cmd === "team") {
  if (!args[1]) { console.error("usage: ara1769 team <file.json>"); process.exit(1); }
  printReport(analyze(JSON.parse(readFileSync(args[1], "utf-8"))));
} else if (cmd === "grafico") {
  if (args[1]) { writeFileSync(args[1], graficoSvg()); console.log("wrote", args[1]); }
  else process.stdout.write(graficoSvg());
} else if (cmd === "serve") serve();
else { console.error("usage: ara1769 <demo|team <file.json>|grafico [out.svg]|serve|--version>"); process.exit(cmd ? 1 : 0); }
