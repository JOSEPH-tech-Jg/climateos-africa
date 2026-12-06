"""ClimateOS AI Engine HTTP service.

A dependency-free reference inference server for the domain models in
``ai-engine``. It exposes the same stable contract the NestJS backend and
the microservices consume, while keeping the models swappable for trained
artefacts later.

Run:
    python ai-engine/serve.py --port 8100
"""

from __future__ import annotations

import argparse
import json
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))

import registry  # noqa: E402
from copilot_loader import load_agent  # noqa: E402


def model_catalog() -> list[dict]:
    catalog = []
    for name, (domain, class_name) in registry.CATALOG.items():
        catalog.append(
            {
                "name": name,
                "model": class_name,
                "domain": domain,
                "status": "available",
            }
        )
    return catalog


class Handler(BaseHTTPRequestHandler):
    server_version = "ClimateOSAI/1.0"

    def _send(self, status: int, payload: object) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def _body(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length)
        parsed = json.loads(raw.decode("utf-8"))
        if not isinstance(parsed, dict):
            raise ValueError("Request body must be a JSON object")
        return parsed

    def log_message(self, format: str, *args: object) -> None:  # noqa: A003
        print("%s - %s" % (self.address_string(), format % args))

    def do_OPTIONS(self) -> None:  # noqa: N802
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.end_headers()

    def do_GET(self) -> None:  # noqa: N802
        if self.path == "/health":
            self._send(200, {"service": "ai-engine", "status": "ok", "models": len(registry.CATALOG)})
            return
        if self.path == "/models":
            self._send(200, {"models": model_catalog()})
            return
        if self.path == "/copilot":
            self._send(
                200,
                {
                    "personas": [
                        "planner",
                        "climate",
                        "farmer",
                        "government",
                        "finance",
                    ]
                },
            )
            return
        self._send(404, {"error": "Not found", "path": self.path})

    def do_POST(self) -> None:  # noqa: N802
        try:
            body = self._body()
            if self.path.startswith("/predict/"):
                name = self.path.split("/predict/", 1)[1]
                model = registry.load(name)
                prediction = model.score(**body)
                self._send(
                    200,
                    {
                        "model": prediction.model,
                        "score": prediction.score,
                        "label": prediction.label,
                        "drivers": prediction.drivers,
                    },
                )
                return
            if self.path.startswith("/copilot/"):
                persona = self.path.split("/copilot/", 1)[1]
                agent = load_agent(ROOT, persona)
                question = str(body.get("question", "What should I do next?"))
                context = body.get("context") if isinstance(body.get("context"), dict) else {}
                self._send(200, agent.advise(question, context))
                return
            self._send(404, {"error": "Not found", "path": self.path})
        except KeyError:
            self._send(404, {"error": "Unknown model or persona"})
        except TypeError as error:
            self._send(422, {"error": f"Invalid inputs: {error}"})
        except Exception as error:  # noqa: BLE001 - surface a JSON error
            self._send(400, {"error": str(error)})


def main() -> None:
    parser = argparse.ArgumentParser(description="ClimateOS AI Engine")
    parser.add_argument("--host", default="0.0.0.0")
    parser.add_argument("--port", type=int, default=8100)
    args = parser.parse_args()
    server = ThreadingHTTPServer((args.host, args.port), Handler)
    print(f"ai-engine listening on {args.host}:{args.port}")
    server.serve_forever()


if __name__ == "__main__":
    main()
