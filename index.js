console.log("Hello World!");

// NODEJS PACKAGES: CORE EXTERNAL FILE

const fs = require("fs");

const data = fs.readFileSync("./message.txt", "utf8");
console.log(data);
