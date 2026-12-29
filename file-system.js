// Task 3: create a file, then read a file
const fs = require("fs");

// 1. Create welcome.txt with one line
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) return console.error("Could not create welcome.txt:", err.message);
  console.log("welcome.txt created");
});

// 2. Read hello.txt and print its content.
// "utf8" gives us text instead of a Buffer.
fs.readFile("hello.txt", "utf8", (err, data) => {
  if (err) return console.error("Could not read hello.txt:", err.message);
  console.log(data);
});
