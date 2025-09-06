const http = require("http");

http
  .createServer((req, res) => {
    //This object has a property called "url" which holds the part of the url that comes after the domain name
    res.write(req.url);
    res.end();
  })
  .listen(9090);
