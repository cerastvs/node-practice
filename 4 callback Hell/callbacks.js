//callback is a function parameter that calls another function
//take a look at these async functions that doesnt wait for the function that is above it before executing

//NO CALLBACKS
function task1() {
  setTimeout(() => {
    console.log("task 1 completed");
  }, 30);
} //last

function task2() {
  setTimeout(() => {
    console.log("task 2 completed");
  }, 10);
} //second

function task3() {
  setTimeout(() => {
    console.log("task 3 completed");
  }, 15);
} //third

function task4() {
  setTimeout(() => {
    console.log("task 4 completed");
  }, 100);
} //first

//take a look at the order that you want to
task1();
task2();
task3();
task4();
//it doesnt go as you expected cause the task 4 has the most smallest amount of millisecond to execute

//for it be sequenced we need callbacks

//CALLBACK HELL
function callbackTask1(callback) {
  setTimeout(() => {
    console.log("task 1 completed");
    callback();
  }, 3000);
}

function callbackTask2(callback) {
  setTimeout(() => {
    console.log("task 2 completed");
    callback();
  }, 1000);
}

function callbackTask3(callback) {
  setTimeout(() => {
    console.log("task 3 completed");
    callback();
  }, 1500);
}

function callbackTask4(callback) {
  setTimeout(() => {
    console.log("task 4 completed");
    callback();
  }, 100);
}

//This will execute in order now
setTimeout(() => {
  console.log("\n\n\n");
}, 2999);

callbackTask1(() => {
  callbackTask2(() => {
    callbackTask3(() => {
      callbackTask4(() => {
        console.log("all tasks complete");
      });
    });
  });
});
