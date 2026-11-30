async function test(resolve) {
    console.log('a')
    let a=await Promise.resolve(10);
   console.log('b')
}
console.log(1)
test()
console.log(2)



async function main() {
    console.log('a')
    let a=await 10
   console.log('b')
}
console.log(1)
main()
console.log(2)



console.log(1)
      |
      v
     1

test()/main()
      |
      v
console.log('a')
      |
      v
     a

      |
      v
    await
      |
      v
function pauses
remaining code:
console.log('b')
goes to resume later

      |
      v
console.log(2)
      |
      v
     2

Call Stack empty
      |
      v
Microtask runs
      |
      v
console.log('b')
      |
      v
     b

The main difference is only what you are awaiting:

await Promise.resolve(10)
        ↓
awaiting a Promise

await 10
        ↓
awaiting a normal value

But in both cases, the code after await resumes asynchronously in the microtask queue.

One small correction: your first function has resolve as a parameter:

async function test(resolve)

but you do not use that parameter, so it can simply be:

async function test() {

Easy rule to remember:

await always pauses the async function and continues the rest later as a microtask, whether you await a Promise or a normal value.