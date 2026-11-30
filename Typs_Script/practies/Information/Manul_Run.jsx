1. Create a project
mkdir my-typescript-app
cd my-typescript-app
2. Initialize Node.js
npm init -y

This creates a package.json file.

3. Install TypeScript
npm install --save-dev typescript

Check the version:

npx tsc -v

Example output:

Version 7.0.0
4. Create a TypeScript configuration
npx tsc --init

This creates a tsconfig.json file.

5. Create folders
project/
│
├── src/
│   └── index.ts
│
├── dist/
│
├── package.json
└── tsconfig.json
6. Write your first TypeScript program

src/index.ts

let name: string = "Jugal";

console.log("Hello", name);
7. Compile TypeScript
npx tsc

It converts:

src/index.ts

into

dist/index.js

(if your tsconfig.json specifies "outDir": "./dist").

8. Run the JavaScript
node dist/index.js

Output:

Hello Jugal