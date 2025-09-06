const EventEmitter = require("events");
const { emit } = require("process");

const emitter = new EventEmitter();

emitter.on("logging", (e) => {
  console.log(e);
});

emitter.emit("logging", "log this");
