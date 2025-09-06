const fs = require("fs");

//The fs.appendFile() method appends the specified content at the end of the specified file
fs.appendFile("mynewfile.txt", " new content", (err) => {
  if (err) throw err;
  console.log("saved");
});

//fs.writeFile() method replaces the specified file and content

fs.unlink("deleteMe.txt", (err) => {
  if (err) throw err;
  console.log("file deleted");
});

//fs.rename() method renames the specified file

fs.rename("mynewfile.txt", "renamedFile.txt", (err) => {
  if (err) throw err;
  console.log("file RENAMED");
});
