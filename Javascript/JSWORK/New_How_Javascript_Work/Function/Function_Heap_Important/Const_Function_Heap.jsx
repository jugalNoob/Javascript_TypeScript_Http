═══════════════════════════════════════════════════════════════════════════════
                      CONST ARROW FUNCTION LIFECYCLE
                    With Temporal Dead Zone (TDZ) Explained
═══════════════════════════════════════════════════════════════════════════════

CODE:
  const test = () => {
    console.log("jugal");
  };
  test();

═══════════════════════════════════════════════════════════════════════════════
PHASE 1: MEMORY CREATION (Before Any Code Runs)
═══════════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────┐         ┌─────────────────────────────┐
│      SCOPE / VARIABLES CREATED      │         │     HEAP MEMORY             │
├─────────────────────────────────────┤         ├─────────────────────────────┤
│                                     │         │                             │
│  test ─────┐                        │         │  0x100                      │
│            │                        │         │  ┌───────────────────────┐  │
│            │  [UNINITIALIZED]       │         │  │ () => {               │  │
│            │  [TDZ - DO NOT USE]    │         │  │   console.log("jugal")│  │
│            │                        │         │  │ }                     │  │
│            └────────────────────────┼─────────┼──│ (Arrow Function)      │  │
│                                     │         │  │                       │  │
└─────────────────────────────────────┘         │  └───────────────────────┘  │
                                                │                             │
                                                └─────────────────────────────┘

KEY POINT: The arrow function ALREADY EXISTS in the heap!
           But 'test' is not yet connected to it — it's blocked by the TDZ.

═══════════════════════════════════════════════════════════════════════════════
PHASE 2: CODE EXECUTION (Runs Line By Line)
═══════════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────────────┐
│  LINE 1: const test = () => { console.log("jugal"); };                      │
└─────────────────────────────────────────────────────────────────────────────┘

BEFORE THIS LINE EXECUTES:
┌────────────────────────────────┐
│ try { console.log(test); }     │
│                                │
│ ❌ ReferenceError!             │
│ Cannot access 'test' before    │
│    initialization              │
│                                │
│ The TDZ is STILL ACTIVE        │
└────────────────────────────────┘


AT THIS LINE (Assignment happens):
┌────────────────────────────────────────────────────────────┐
│ const test = () => {                                       │
│   ↓                                                         │
│ test = 0x100   ← Connection established!                   │
│   ↑                                                         │
│ };                                                          │
│                                                            │
│ TDZ is CLEARED — test now safely points to heap address   │
└────────────────────────────────────────────────────────────┘

AFTER THIS LINE:
┌────────────────────────────────────────────────────────────┐
│ test();  ✅ WORKS!                                         │
│                                                            │
│ test is now bound to 0x100                                 │
│ Function executes → prints "jugal"                         │
└────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════════════
TIMELINE: When Can You Use 'test'?
═══════════════════════════════════════════════════════════════════════════════

TIME FLOWS DOWN →

┌─────────────────────────────────────────────────────────────────────────────┐
│  Script starts                                                              │
│         ↓                                                                   │
│  MEMORY CREATION PHASE                                                      │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ • Arrow function created at 0x100                                   │   │
│  │ • 'test' binding created but UNINITIALIZED                          │   │
│  │ • TDZ BEGINS ⚠️                                                     │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│         ↓                                                                   │
│  CODE EXECUTION PHASE STARTS                                                │
│         ↓                                                                   │
│  ╔═════════════════════════════════════════════════════════════════╗       │
│  ║ TEMPORAL DEAD ZONE (TDZ) WINDOW                                ║       │
│  ║                                                                 ║       │
│  ║ console.log(test);  ← ❌ ReferenceError!                       ║       │
│  ║ test();             ← ❌ ReferenceError!                       ║       │
│  ║ if(test) {...}      ← ❌ ReferenceError!                       ║       │
│  ║                                                                 ║       │
│  ║ Any access throws before the assignment line runs              ║       │
│  ╚═════════════════════════════════════════════════════════════════╝       │
│         ↓                                                                   │
│  const test = () => { ... };  ← Assignment line reached                    │
│         ↓                                                                   │
│  TDZ ENDS ✅ — 'test' is now initialized                                   │
│         ↓                                                                   │
│  ╔═════════════════════════════════════════════════════════════════╗       │
│  ║ SAFE TO USE                                                      ║       │
│  ║                                                                 ║       │
│  ║ test();             ← ✅ WORKS! Calls the function              ║       │
│  ║ console.log(test);  ← ✅ WORKS! Logs function reference         ║       │
│  ║ if(test) {...}      ← ✅ WORKS! test is truthy                  ║       │
│  ║                                                                 ║       │
│  ╚═════════════════════════════════════════════════════════════════╝       │
│         ↓                                                                   │
│  Script ends                                                                │
└─────────────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════════════
COMPARISON: VAR vs LET/CONST
═══════════════════════════════════════════════════════════════════════════════

┌──────────────────────────────────────┬──────────────────────────────────────┐
│  VAR (Function Declaration)          │  CONST (Arrow Function)              │
├──────────────────────────────────────┼──────────────────────────────────────┤
│                                      │                                      │
│  var test = () => {...};             │  const test = () => {...};           │
│                                      │                                      │
│  MEMORY PHASE:                       │  MEMORY PHASE:                       │
│  ┌──────────────────────────────┐   │  ┌──────────────────────────────┐   │
│  │ test → 0x100 (READY!)        │   │  │ test → uninitialized (TDZ)   │   │
│  │ ✅ Immediately bound         │   │  │ ❌ Forbidden to use          │   │
│  └──────────────────────────────┘   │  └──────────────────────────────┘   │
│                                      │                                      │
│  BEFORE ASSIGNMENT:                  │  BEFORE ASSIGNMENT:                  │
│  ┌──────────────────────────────┐   │  ┌──────────────────────────────┐   │
│  │ console.log(test);           │   │  │ console.log(test);           │   │
│  │ ✅ Returns undefined         │   │  │ ❌ ReferenceError!           │   │
│  │    (Silent, but wrong!)      │   │  │    (Caught immediately)      │   │
│  └──────────────────────────────┘   │  └──────────────────────────────┘   │
│                                      │                                      │
│  AFTER ASSIGNMENT:                   │  AFTER ASSIGNMENT:                   │
│  ┌──────────────────────────────┐   │  ┌──────────────────────────────┐   │
│  │ test();                      │   │  │ test();                      │   │
│  │ ✅ Works                     │   │  │ ✅ Works                     │   │
│  └──────────────────────────────┘   │  └──────────────────────────────┘   │
│                                      │                                      │
│  VERDICT: Confusing bugs happen      │  VERDICT: Error is thrown exactly    │
│  silently because undefined looks    │  where you made the mistake.         │
│  like a valid value.                 │  Much safer!                         │
│                                      │                                      │
└──────────────────────────────────────┴──────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════════════
WHY THE TDZ EXISTS (The Real Reason)
═══════════════════════════════════════════════════════════════════════════════

❌ OLD (VAR):                          ✅ NEW (CONST/LET):
   Code runs, returns undefined       Code crashes at the exact spot
   Bug appears 10 lines later          Bug is obvious immediately
   Debugging is painful                Debugging is easy

The TDZ is a feature, not a bug. It's JavaScript's way of saying:
"Stop! You're using a variable before you defined it. This should fail loudly."

═══════════════════════════════════════════════════════════════════════════════
THE FULL PICTURE: Where Everything Lives
═══════════════════════════════════════════════════════════════════════════════

MEMORY CREATION PHASE:

STACK (Scope Chain)                   HEAP (Objects/Functions)
┌─────────────────────┐              ┌──────────────────────────┐
│  Global Scope       │              │  0x100                   │
│  ┌───────────────┐  │              │  ┌────────────────────┐  │
│  │ test ────────────┼──────────────┼──│ () => {...}        │  │
│  │ [TDZ]         │  │              │  │ (Arrow Function)   │  │
│  │               │  │              │  └────────────────────┘  │
│  └───────────────┘  │              │                          │
└─────────────────────┘              └──────────────────────────┘

CODE EXECUTION (After assignment):

STACK (Call Stack / Scopes)           HEAP
┌─────────────────────┐              ┌──────────────────────────┐
│  Global Scope       │              │  0x100                   │
│  ┌───────────────┐  │              │  ┌────────────────────┐  │
│  │ test ────────────┼──────────────┼──│ () => {...}        │  │
│  │ (initialized) │  │              │  │ (Arrow Function)   │  │
│  │               │  │              │  └────────────────────┘  │
│  └───────────────┘  │              │                          │
│                     │              │  When test() is called:  │
│  test() call:       │              │  Jump to 0x100 and run   │
│  ┌───────────────┐  │              │  console.log("jugal")    │
│  │ Execution Ctx │  │              │                          │
│  │ (temporary)   │  │              │                          │
│  └───────────────┘  │              │                          │
└─────────────────────┘              └──────────────────────────┘

═══════════════════════════════════════════════════════════════════════════════
SUMMARY
═══════════════════════════════════════════════════════════════════════════════

1. MEMORY PHASE
   • Arrow function is created in heap immediately
   • 'test' binding is created but LOCKED (TDZ)

2. CODE EXECUTION STARTS
   • Any attempt to USE 'test' before the assignment line → ReferenceError
   • This is intentional! It catches bugs early.

3. ASSIGNMENT LINE RUNS
   • const test = () => {...};
   • The lock is lifted
   • 'test' now safely points to the function at 0x100

4. AFTER ASSIGNMENT
   • test() works normally
   • The function can be called, passed, stored, etc.

═══════════════════════════════════════════════════════════════════════════════