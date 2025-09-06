const fs = require("node:fs");
const fsp = require("node:fs/promises");

async function promiseExample() {
  try {
    const content = "wtite this boi";
    fsp.writeFile("doc.txt", content);
  } catch (err) {
    console.log(err);
  }
}

const content = "write this";
// remember that fs methods are a asychronous function
fs.writeFile("doc.txt", content, (err) => {
  if (err) {
    console.log("error");
  } else {
    console.log("success asyc");
  }
});

console.log("here first");
// to use sychronous try this

try {
  fs.writeFileSync("doc.txt", content);
  console.log("success sync");
} catch (err) {
  console.log(err);
}

console.log("here second");
//we can also use promises via the fs/promises
promiseExample();
