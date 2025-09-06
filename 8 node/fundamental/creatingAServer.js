const http = require("http");
const myFirstModule = require("./myFirstModule");

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`hello world the time now is ${myFirstModule()}`);
  })
  .listen(3000);
