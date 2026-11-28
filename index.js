// NODEJS PACKAGES: CORE EXTERNAL FILE

const fs = require("fs");
const moment = require("moment");

const data = fs.readFileSync("./message.txt", "utf8");

setInterval(function () {
  const time = moment().format("HH:mm:ss");
  console.log(data, time);
}, 1000);

/* 

GIT COMMANDS:
  - git init

  - git status
  - git add .
  - git commit -m "feat/fix: message content"

  - git remote
  - git remote add origin HTTPS
  - git pull origin master
  - git push origin master

*/
