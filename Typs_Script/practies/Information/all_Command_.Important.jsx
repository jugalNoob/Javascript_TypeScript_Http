Install tsx:

npm install --save-dev tsx

::::

Run directly:

npx tsx src/index.ts

or 

npm run dev 

:::

To check for type errors:

npx tsc --noEmit


::: Install 


Better project setup

Install TypeScript:

npm install -D typescript

Create a tsconfig.json:

npx tsc --init

Then use scripts like this:

"scripts": {
  "dev": "tsx watch index.ts",
  "type-check": "tsc --noEmit",
  "build": "tsc",
  "start": "node dist/index.js"
}


:_: Now you have:

npm run dev

Runs the app.

:_:  pm run type-check

Checks for TypeScript errors without generating JavaScript files.

npm run build

Compiles .ts files into .js.



Terminal 2

npm run type-check -- --watch

Continuously reports TypeScript errors as you save files