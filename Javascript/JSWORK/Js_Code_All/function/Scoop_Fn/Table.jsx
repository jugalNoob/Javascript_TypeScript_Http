| Scope Type       | Where defined           | Accessible        |
| ---------------- | ----------------------- | ----------------- |
| Global           | outside all             | everywhere        |
| Function (Local) | inside function         | only inside       |
| Block            | inside `{}`             | only block        |
| Outer            | parent scope            | child can access  |
| Inner            | inside another          | local only        |
| Lexical          | based on code structure | fixed             |
| Closure          | function + memory       | persists          |
| Module           | per file                | controlled export |
| TDZ              | let/const before init   | not accessible    |





🧠 Visual (important)
Global Scope
   ↓
Outer Function
   ↓
Inner Function
   ↓
Block {}


👉 Inner can go UP
👉 Outer cannot go DOWN

⚡ One-line memory trick

👉 JS scope = “inside can access outside, outside cannot access inside”

🚀 Interview tip

If asked:

👉 “Difference between lexical scope and closure?”

Say:

Lexical scope = where variables are accessible
Closure = function remembers variables even after outer function ends