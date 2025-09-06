const http = require("http");
//you can add a debugger here by ctrl+shift+p then look for the toggle auto attach then choose
//ot you can execute node --inspect filename
http
  .createServer((req, res) => {
    res.write("hello");
    res.end();
  })
  .listen(3000);
