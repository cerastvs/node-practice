const fs = require("fs");

//sychronous is a kind of flow that doesnt await for the first lines to be done before moving on
// synchronous on the other hand awaits for the process to be done before proceeding
//fs methods are sychronoos by deafult
//take a look at this flow

//sync
try {
  fs.renameSync("this.json", "that.json");
} catch (err) {
  if (err) console.log("error");
} //first

console.log("here"); //second

//async

fs.rename("this.json", "that.json", () => {
  console.log("error");
}); //second
console.log("here"); //first
