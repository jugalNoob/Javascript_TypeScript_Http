const arr=[10 ,'xxx' , 30 , 'xxnx']

console.log(arr)



STACK FRAME                 HEAP MEMORY (The Playground)
    +----------------+       +------------------------------------------------+
    | Variable: arr  |       |  ARRAY OBJECT (Address: 0x0021)                |
    | Value: 0x0021  |------>|  +------------------------------------------+  |
    +----------------+       |  | [Map] -> PACKED_ELEMENTS (Shape Info)    |  |
                             |  | [Props] -> {} (Empty Object Properties)  |  |
                             |  | [Elements] -> 0x8888 (Pointer to Store)  |--+
                             |  +------------------------------------------+  |
                             |                                                |
                             |  ELEMENTS BACKING STORE (Address: 0x8888)      |
                             |  +-----------+------------------------------+  |
                             |  | Index [0] | 10 << 1 (Smi - Tagged 0)     |  |
            +----------------|--| Index [1] | 0xAAAA (Pointer - Tagged 1)  |  |
            |                |  | Index [2] | 30 << 1 (Smi - Tagged 0)     |  |
            |   +------------|--| Index [3] | 0xBBBB (Pointer - Tagged 1)  |  |
            |   |            |  +-----------+------------------------------+  |
            |   |            |                                                |
            |   |            |  STRING OBJECTS                                |
            |   |            |  +------------------------------------------+  |
            +---|----------->|  0xAAAA : { length: 3, value: "xxx"  }      |  |
                |            |  +------------------------------------------+  |
                +----------->|  0xBBBB : { length: 4, value: "xxnx" }      |  |
                             |  +------------------------------------------+  |
                             +------------------------------------------------+