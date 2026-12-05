import http from "node:http";

export type Json = Record<string, unknown> | unknown[] | string | number | boolean | null;

export interface RequestContext {
  method: string;
  path: string;
  query: URLSearchParams;
  body: unknown;
}

export type RouteHandler = (ctx: RequestContext) => Json | Promise<Json>;

export function serve(name: string, port: number, routes: Record<string, RouteHandler>): void {
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
    const key = `${req.method ?? "GET"} ${url.pathname}`;

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }

    if (url.pathname === "/health") {
      send(res, 200, { service: name, status: "ok" });
      return;
    }

    const handler = routes[key];
    if (!handler) {
      send(res, 404, { error: "Not found", path: url.pathname });
      return;
    }

    try {
      const body = await readBody(req);
      const payload = await handler({
        method: req.method ?? "GET",
        path: url.pathname,
        query: url.searchParams,
        body,
      });
      send(res, 200, payload);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Request failed";
      const status = message.toLowerCase().includes("unauthorized") ? 401 : 400;
      send(res, status, { error: message });
    }
  });

  server.listen(port, () => {
    console.log(`${name} listening on ${port}`);
  });
}

function send(res: http.ServerResponse, status: number, payload: Json): void {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload));
}

function readBody(req: http.IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    req.on("end", () => {
      if (chunks.length === 0) {
        resolve(null);
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}
