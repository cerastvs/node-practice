//You can assign event handlers to your own events with the EventEmitter object.
const Ev = require("events");
const eventEmitter = new Ev.EventEmitter();

function scream() {
  console.log("AAAAAAAAAAAAAAAAAAAA");
  eventEmitter.emit("scream");
}

const myEventHandler = () => {
  console.log("Somebody Screamed");
};

eventEmitter.on("scream", myEventHandler);

scream();
