const http = require("http");

//Split the query string into readable parts using url methods
const url = require("url");

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    const q = url.parse(req.url, true).query;
    const txt = q.year + " " + q.month;
    res.write(txt);
    res.end();
  })
  .listen(9090);

//try it at http://localhost:9090/?year=2024&month=december
