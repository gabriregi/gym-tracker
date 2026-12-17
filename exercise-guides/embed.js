// Copia exercise-visual-specs.json dentro index.html, tra i marcatori /*GUIDES:start*/ e /*GUIDES:end*/.
// Uso: node exercise-guides/embed.js   (dalla cartella gym-tracker)
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const specs = JSON.parse(fs.readFileSync(path.join(__dirname, "exercise-visual-specs.json"), "utf8"));
const file = path.join(root, "index.html");
const html = fs.readFileSync(file, "utf8");
const re = /\/\*GUIDES:start\*\/[\s\S]*?\/\*GUIDES:end\*\//;
if (!re.test(html)) throw new Error("marcatori GUIDES non trovati in index.html");
fs.writeFileSync(file, html.replace(re, () => "/*GUIDES:start*/const GUIDES=" + JSON.stringify(specs) + ";/*GUIDES:end*/"));
console.log("incorporate", specs.length, "guide");
