const EventEmmiter = require("node:events");
const eventEmmiter = new EventEmmiter();

eventEmmiter.on("start", () => {
  console.log("it started");
});

eventEmmiter.emit("start");

//You can pass arguments to the event handler by passing them as additional arguments to emit()

eventEmmiter.on("passNumber", (number) => {
  console.log(number);
});

eventEmmiter.emit("passNumber", 212);
