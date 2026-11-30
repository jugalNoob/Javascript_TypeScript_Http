13. Node.js + TypeScript
import fs from "fs";

const data=fs.readFileSync("test.txt","utf-8");

console.log(data);

Environment Variable

const port:number=Number(process.env.PORT)||3000;