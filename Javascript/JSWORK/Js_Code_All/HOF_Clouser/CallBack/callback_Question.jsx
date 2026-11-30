1️⃣ What is a callback in JavaScript?

Answer:
A callback is a function passed as an argument to another function, which is executed later, usually after some operation is completed.

Example:

function greet(name, callback){
    console.log('Hello ' + name)
    callback()
}

greet('Jugal', () => console.log('Callback executed!'))


Output:

Hello Jugal
Callback executed!

2️⃣ Why do we use callbacks?

Answer:

To handle asynchronous tasks (like setTimeout, API calls, file operations)

To control the flow of code

To reuse functions

Example:

function download(callback){
    setTimeout(() => {
        console.log('Download complete')
        callback()
    }, 1000)
}

download(() => console.log('Notify user'))

3️⃣ What is callback hell?

Answer:
Callback hell occurs when multiple callbacks are nested inside each other, making the code hard to read and maintain.

Example (callback hell):

download(() => {
    process(() => {
        compress(() => {
            upload(() => {
                notify()
            })
        })
    })
})

4️⃣ How to avoid callback hell?

Answer:

Use Promises

download()
  .then(() => process())
  .then(() => compress())
  .then(() => upload())
  .then(() => notify())


Use async/await

async function runTasks(){
    await download()
    await process()
    await compress()
    await upload()
    notify()
}
runTasks()


✅ These make code flat and readable.

5️⃣ Difference between callback and promise