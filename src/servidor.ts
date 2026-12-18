// Local server, 127.0.0.1:17690 only, node:http stdlib.
import { createServer } from "node:http";
import { analyze, demo } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 17690;
export const health = () => ({ ok: true, agente: "ara1769", porta: PORT });
export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, body: string, type: string) => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, PAGE, "text/html; charset=utf-8");
    if (req.method === "GET" && req.url === "/api/health") return send(200, JSON.stringify(health()), "application/json");
    if (req.method === "GET" && req.url === "/api/demo") return send(200, JSON.stringify(demo()), "application/json");
    if (req.method === "POST" && req.url === "/api/team") {
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", () => {
        try { send(200, JSON.stringify(analyze(JSON.parse(body || "{}"))), "application/json"); }
        catch (e) { send(400, JSON.stringify({ error: String(e) }), "application/json"); }
      });
      return;
    }
    send(404, JSON.stringify({ error: "not found" }), "application/json");
  });
}
export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => console.log(`ARA 1769 on http://127.0.0.1:${PORT}`));
}
