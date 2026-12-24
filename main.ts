import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const answer = text.replace(/([^\n]+)\n?/g, (_, line) =>
  [...line].reverse().join("") + "\n",
);
fs.writeFileSync("/output/" + name.replace(/in$/, "out"), answer);
