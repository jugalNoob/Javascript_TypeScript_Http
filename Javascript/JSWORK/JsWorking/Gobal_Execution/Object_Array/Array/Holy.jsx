CALL STACK                           HEAP MEMORY
    +----------------+       +------------------------------------------------+
    | Variable: arr  |       |  ARRAY OBJECT (Address: 0x0021)                |
    | Value: 0x0021  |------>|  +------------------------------------------+  |
    +----------------+       |  | [Map] -> HOLEY_SMI_ELEMENTS              |  |
                             |  | [Length] -> 101                          |  |
                             |  | [Elements] -> 0x9999 (Backing Store) ----|--+
                             |  +------------------------------------------+  |
                             |                                                |
                             |  FIXED_ARRAY STORE (Address: 0x9999)           |
                             |  +-----------+------------------------------+  |
                             |  | Index [0] | 10 (Smi)                     |  |
                             |  | Index [1] | 20 (Smi)                     |  |
                             |  | Index [2] | <the_hole> (Special Pointer) |  |
                             |  |   ...     | <the_hole>                   |  |
                             |  | Index [99]| <the_hole>                   |  |
                             |  | Index [100| 50 (Smi)                     |  |
                             |  +-----------+------------------------------+  |
                             +------------------------------------------------+





                             Why "Holes" Hurt Performance
When you access an element in a Packed array, V8 does a simple bounds check and grabs the value. In a Holey array, the process is much more expensive:

Check Bounds: Is the index within the length? (Yes).

Check for Hole: Is the value at this index the <the_hole> pointer?

Prototype Chain Lookup: If it is a hole, V8 cannot just return undefined. It must check Array.prototype to see if someone manually added a value there (e.g., Array.prototype[2] = 'surprise').

Lookup Further: If not on the prototype, it looks up the entire chain until it hits the end, then finally returns undefined.

The "Elements Kind" Hierarchy
V8 tracks the "Kind" of your array to know how many checks to perform. Transitions only move down this list (becoming more "expensive"):

PACKED_SMI_ELEMENTS (Fastest - only small integers, no holes)

HOLEY_SMI_ELEMENTS (Small integers with holes)

PACKED_DOUBLE_ELEMENTS (Floating point numbers, no holes)

HOLEY_DOUBLE_ELEMENTS (Floating point numbers with holes)

PACKED_ELEMENTS (Mixed types/objects, no holes)

HOLEY_ELEMENTS (Slowest - mixed types with holes)