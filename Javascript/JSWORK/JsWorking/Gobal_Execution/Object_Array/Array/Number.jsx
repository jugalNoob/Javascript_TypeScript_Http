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




                                     CALL STACK (Execution)               HEAP MEMORY (The Engine's Storage)
    +-------------------------+        +-------------------------------------------+
    | Global Context          |        | ADDRESS: 0x0021 (JSArray Object)          |
    |-------------------------|        | +---------------------------------------+ |
    |                         |        | | [Header] : GC & Metadata              | |
    |   const arr             |        | | [Map]    : 0x999 (PACKED_SMI_ELEMENTS)| |
    |   Value: [ 0x0021 ] ----|--------|-> [Props]  : 0x111 (Empty/Named Props)  | |
    |          (Pointer)      |        | | [Elements]: 0x8888 (The Data Store) --|--+
    |                         |        | | [Length] : 4                          | |
    +-------------------------+        | +---------------------------------------+ |
                                       |                                           |
                                       | ADDRESS: 0x8888 (FixedArray Store)        |
      POINTER TAGGING TRICK            | +----------+----------------------------+ |
      Smi (Small Integer):             | | Offset   | Raw Memory Data            | |
      Binary ends in '0'               | |----------|----------------------------| |
                                       | | [0]      | 0x00000014 (10 << 1 | 0)   | |
      Pointer:                         | | [1]      | 0x00000028 (20 << 1 | 0)   | |
      Binary ends in '1'               | | [2]      | 0x0000003C (30 << 1 | 0)   | |
                                       | | [3]      | 0x00000050 (40 << 1 | 0)   | |
                                       | +----------+----------------------------+ |
                                       +-------------------------------------------+