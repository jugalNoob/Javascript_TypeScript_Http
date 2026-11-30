Run without compiling every time (Recommended)

Install tsx:

npm install --save-dev tsx

Run directly:

npx tsx src/index.ts

To check for type errors:

npx tsc --noEmit

This combination gives you fast execution with tsx and full type safety with the

npm run dev


You don't need to run tsc first.

Auto-reload while coding

npx tsx watch src/index.ts

npx tsx watch index.ts

Whenever you save index.ts, it automatically reruns.

npx tsc -v