const http = require("http");
const fs = require("fs");
const url = require("url");

http
  .createServer((req, res) => {
    const q = url.parse(req.url, true);
    const fileName = "." + q.pathname;
    console.log(fileName);
    fs.readFile(fileName, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/html" });
        return res.end("404, page not found");
      }

      res.writeHead(202, { "Content-type": "text/html" });
      res.write(data);
      return res.end();
    });
  })
  .listen(8080);
