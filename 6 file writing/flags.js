//by default this api replaces sa content of the file youre writing
// we use flags to change this default

const fsp = require("node:fs/promises");

async function promiseExample(content) {
  try {
    fsp.writeFile("doc.txt", content, { flag: "a+" });
  } catch (err) {
    console.log(err);
  }
}

promiseExample(" append this");

//flag values
//r+  opens the file for reading and writing
//w+  reading and writing and it also positions the stream at the beginning of the file
//a   writing and it also positions the stream at the end of the file
//a+  reading and writing and it also positions the stream at the end of the file

//another option is to use append method

async function append(content) {
  try {
    fsp.appendFile("doc.txt", content);
  } catch (err) {
    console.log(err);
  }
}

append(" append this one using append method");
