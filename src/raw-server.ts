
import { createServer } from "node:http";

const server = createServer((req, res) => {
  // GET /health
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  // POST /echo
  if (req.method === "POST" && req.url === "/echo") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        res.writeHead(200, {
          "Content-Type": "application/json",
        });

        res.end(JSON.stringify(data));
      } catch {
        res.writeHead(400, {
          "Content-Type": "application/json",
        });

        res.end(JSON.stringify({
          error: "Invalid JSON",
        }));
      }
    });

    return;
  }

  // Unknown routes
  res.writeHead(404, {
    "Content-Type": "application/json",
  });

  res.end(JSON.stringify({
    error: "Not found",
  }));
});

server.listen(3001, () => {
  console.log("Raw HTTP server running on port 3001");
});
