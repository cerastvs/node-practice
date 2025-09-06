const fsp = require("node:fs/promises");
const fs = require("node:fs");

fs.readFile("doc.txt", "utf8", (err, data) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(data);
});
