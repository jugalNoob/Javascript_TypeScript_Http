const arr=[10 , 20 , 30 , 40]

console.log(arr)


STACK (Memory Phase)                 HEAP MEMORY
   (Fast, fixed-size frames)          (Large, dynamic storage)
  +-------------------------+        +--------------------------+
  | Execution Context (GEC) |        |        0x0021            |
  |-------------------------|        |  +--------------------+  |
  |                         |        |  |  Array Object      |  |
  |  const arr: [0x0021]  --|--------|->|--------------------|  |
  |           (Pointer)     |        |  | Map: PACKED_SMI    |  |
  |                         |        |  | Length: 4          |  |
  +-------------------------+        |  |--------------------|  |
                                     |  | Elements:          |  |
                                     |  | [0]: 10 (Smi)      |  |
                                     |  | [1]: 20 (Smi)      |  |
                                     |  | [2]: 30 (Smi)      |  |
                                     |  | [3]: 40 (Smi)      |  |
                                     |  +--------------------+  |
                                     +--------------------------+




                                     Execution Context (Stack)
┌───────────────────────┐
│ arr → 0x0021          │
└───────────┬───────────┘
            ▼
Heap Memory
┌──────────────────────────────┐
│ JSArray @ 0x0021             │
│ elements: [10,20,30,40]      │
│ length: 4                    │
│ elements_kind: PACKED_SMI    │
└──────────────────────────────┘
