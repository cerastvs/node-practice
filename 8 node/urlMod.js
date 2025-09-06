const url = require("url");
const address = "http://localhost:8080/default.htm?year=2017&month=february";
var q = url.parse(address, true);

console.log(q.hostname);
console.log(q.pathname);
console.log(q.search);

const qdata = q.query;
console.log(qdata.month);
