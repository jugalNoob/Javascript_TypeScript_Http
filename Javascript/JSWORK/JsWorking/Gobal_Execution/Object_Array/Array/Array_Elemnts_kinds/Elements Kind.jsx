The "Elements Kind" Hierarchy
V8 tracks the "Kind" of your array to know how many checks to perform. Transitions only move down this list (becoming more "expensive"):

PACKED_SMI_ELEMENTS (Fastest - only small integers, no holes)

HOLEY_SMI_ELEMENTS (Small integers with holes)

PACKED_DOUBLE_ELEMENTS (Floating point numbers, no holes)

HOLEY_DOUBLE_ELEMENTS (Floating point numbers with holes)

PACKED_ELEMENTS (Mixed types/objects, no holes)

HOLEY_ELEMENTS (Slowest - mixed types with holes)



1. Memory Layout: HOLEY_ELEMENTS
In this state, the Heap Memory becomes much more fragmented 
because V8 can no longer make assumptions about 
the data size or type.




STACK                                 HEAP MEMORY
  +--------------+        +---------------------------------------------------+
  | arr [0x0021] |---+    | [0x0021] JSArray Object                           |
  +--------------+   |    |  - Map: HOLEY_ELEMENTS (The "Slow Mode" flag)     |
                     |    |  - Elements: 0x5555 ---------------------------+  |
                     +--->|  - Length: 10                                  |  |
                          +------------------------------------------------+  |
                                                                              |
         +--------------------------------------------------------------------+
         |
         V  [0x5555] FixedArray (Elements Store)
  +-------+-------------------------+-----------------------------------------+
  | Index | Value (Tagged Pointers) | Meaning                                 |
  |-------|-------------------------|-----------------------------------------|
  |  [0]  | 0x1111 (Pointer) -------> Points to "xxx" (String Object)         |
  |  [1]  | 0x2222 (Pointer) -------> Points to {a: 1} (JSObject)              |
  |  [2]  | 0xFEED (Special) -------> <the_hole> (Empty/Missing slot)         |
  |  [3]  | 10 << 1 (Smi)           | Small Integer 10 (Still tagged)         |
  |  [...]| <the_hole>              | More empty slots...                     |
  +-------+-------------------------+-----------------------------------------+