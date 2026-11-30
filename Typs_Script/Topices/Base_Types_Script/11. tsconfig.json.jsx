1. tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "strict": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "esModuleInterop": true,
    "skipLibCheck": true
  }
}

Important options

target → JavaScript version
module → Module system
strict → Strict type checking
rootDir → Source folder
outDir → Compiled output folder
esModuleInterop → Better compatibility with CommonJS packages
skipLibCheck → Skip type checking of declaration files for faster builds