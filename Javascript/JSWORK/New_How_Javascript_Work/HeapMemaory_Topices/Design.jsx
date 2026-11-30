SOURCE CODE
      |
      v

MEMORY PHASE

test ---> 0x100
      |
      v

HEAP MEMORY

0x100
function test() {
   console.log("jugalsharma")
}

      |
      v

CODE PHASE

test()

      |
      v

CALL STACK

+----------+
| test()   |
+----------+
| Global() |
+----------+

      |
      v

OUTPUT

jugalsharma