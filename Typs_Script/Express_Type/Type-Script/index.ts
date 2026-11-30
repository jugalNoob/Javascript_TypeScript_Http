import express, { Request, Response } from "express";
import fs from "node:fs";

const app = express();

const port: number = 9000;

// Read file asynchronously
// fs.readFile("test.txt", "utf-8", (err, data) => {
//   if (err) {
//     console.log(err);
//     return;
//   }

//   console.log(data);
// });

app.get("/home", (req: Request, res: Response): void => {
  try {
    res.send("jugal");
  } catch (error) {
    console.log(error);
  }
});




function test(one:number){
    return one
}
console.log(test(10))


app.listen(port, (): void => {
  console.log(`Server running on port ${port}`);
});