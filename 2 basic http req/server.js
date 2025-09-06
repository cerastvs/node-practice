const http = require("node:http");

const server = http.createServer();

server.on("request", (req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ data: "Hello world" }));
});

server.listen(8000);
