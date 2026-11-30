Here is the corrected list of TypeScript commands. 
Some of the packages in your list
 (like @types/axios, @types/mongoose, 
    and @types/JWT) are not needed because
     those libraries already include their
      own TypeScript definitions.



1. Install tsx (Recommended for development)


npm install -D tsx

Run your project:

npx tsx src/index.ts

Watch mode:

npx tsx watch src/index.ts


2. Install TypeScript


npm install -D typescript

Or install everything commonly needed for an Express backend:

npm install -D typescript tsx ts-node @types/node @types/express @types/cors
Install project dependencies
npm install express cors axios mongoose mongodb jsonwebtoken
Type packages

Only these need @types:

npm install -D @types/node @types/express @types/cors

These do NOT need @types because they already include TypeScript definitions:

✅ axios
✅ mongoose
✅ mongodb
✅ jsonwebtoken

So don't install:

@types/axios      ❌
@types/mongoose   ❌
@types/mongodb    ❌
@types/JWT        ❌
@types/jsonwebtoken ❌
3. Compile TypeScript

Compile once:

npx tsc

Compile continuously:

npx tsc --watch

or

npx tsc -w
4. Check for type errors only
npx tsc --noEmit

Watch for type errors continuously:

npx tsc --noEmit --watch
5. package.json scripts (Recommended)
{
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "type-check": "tsc --noEmit"
  }
}

Now you can run:

npm run dev
npm run build
npm run start
npm run type-check
npm run type-check -- --watch
Note about your command

This is incorrect:

npm tsc watch index.js ❌

It should be one of these:

npx tsc --watch

or

npx tsx watch src/index.ts

For modern Node.js + Express + TypeScript projects, tsx is generally the easiest development tool because it runs .ts files directly and automatically restarts when files change.