                    GLOBAL EXECUTION CONTEXT
┌───────────────────────────────────────────────────┐
│                                                   │
│ Memory Phase                                      │
│                                                   │
│ test → <uninitialized>                            │
│                                                   │
├───────────────────────────────────────────────────┤
│                                                   │
│ Code Phase                                        │
│                                                   │
│ test → Arrow Function                             │
│                                                   │
│ test()                                            │
│                                                   │
└───────────────────────────────────────────────────┘
                         │
                         ▼

                 FUNCTION EXECUTION CONTEXT

┌───────────────────────────────────────────────────┐
│                                                   │
│ a → 18                                            │
│                                                   │
│ if(a > 17)                                        │
│                                                   │
│ console.log(a)                                    │
│                                                   │
│ OUTPUT → 18                                       │
│                                                   │
│ res(18)                                           │
│                                                   │
└───────────────────────────────────────────────────┘
                         │
                         ▼

                  PROMISE STATE

┌─────────────┐
│ Pending     │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Fulfilled   │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Value = 18  │
└─────────────┘

                         │
                         ▼

                 MICROTASK QUEUE

┌─────────────────────────────┐
│ console.log(res)            │
└─────────────────────────────┘

                         │
                         ▼

                    EVENT LOOP

Call Stack Empty ?

YES
 │
 ▼

Move Microtask to Stack

                         │
                         ▼

                 console.log(res)

OUTPUT

18
18