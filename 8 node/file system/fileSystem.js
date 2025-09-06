const fs = require("fs");
const http = require("http");

http
  .createServer((req, res) => {
    fs.readFile("sample.html", (err, data) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write(data);
      return res.end();
    });
  })
  .listen(3000);

//The fs.appendFile() method appends specified content to a file. If the file does not exist, the file will be created

fs.appendFile("mynewfile.txt", "hello content", function (err) {
  if (err) throw err;
  console.log("saved!");
});

//try it!

//fs.open() method takes a "flag" as the second argument, if the flag is "w" for "writing", the specified file is opened for writing. If the file does not exist, an empty file is created

fs.open("mynewfile2", "w", (err) => {
  if (err) throw err;
  console.log("saved");
});

//fs.writeFile() method replaces the specified file and content if it exists. If the file does not exist, a new file, containing the specified content, will be created
fs.writeFile("mynewfile2", "hello new content", function (err) {
  if (err) throw err;
  console.log("saved");
});

fs.writeFile("deleteMe.txt", "delete this using unlink()", (err) => {
  if (err) throw err;
  console.log("File created");
});
