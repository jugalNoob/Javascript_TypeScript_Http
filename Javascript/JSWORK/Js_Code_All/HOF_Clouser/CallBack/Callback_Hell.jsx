🔹 1️⃣ Simple Callback
function greet(name, callback){
    console.log('Hello ' + name)
    callback()
}

function sayGoodbye(){
    console.log('Goodbye!')
}

greet('Jugal', sayGoodbye)


Output:

Hello Jugal
Goodbye!


✅ Simple, one level, easy to read.

🔹 2️⃣ Callback with async (setTimeout)
function downloadFile(callback){
    console.log('Download started')
    setTimeout(() => {
        console.log('Download finished')
        callback()
    }, 1000)
}

function notifyUser(){
    console.log('User notified')
}

downloadFile(notifyUser)


Output (after 1 second):

Download started
Download finished
User notified


✅ Slightly more complex because of async.

🔹 3️⃣ Chained Callbacks (Nested)
function download(callback){
    setTimeout(() => {
        console.log('Downloading file...')
        callback()
    }, 1000)
}

function process(callback){
    setTimeout(() => {
        console.log('Processing file...')
        callback()
    }, 1000)
}

function notify(){
    console.log('All done!')
}

download(() => {
    process(() => {
        notify()
    })
})


Output (after 2 seconds):

Downloading file...
Processing file...
All done!


✅ Notice the nesting starts to appear.

🔹 4️⃣ Multiple Levels → Classic Callback Hell
function download(callback){
    setTimeout(() => {
        console.log('Downloading file...')
        callback()
    }, 1000)
}

function process(callback){
    setTimeout(() => {
        console.log('Processing file...')
        callback()
    }, 1000)
}

function compress(callback){
    setTimeout(() => {
        console.log('Compressing file...')
        callback()
    }, 1000)
}

function upload(callback){
    setTimeout(() => {
        console.log('Uploading file...')
        callback()
    }, 1000)
}

function notify(){
    console.log('All done!')
}

// Nested callbacks → hard to read
download(() => {
    process(() => {
        compress(() => {
            upload(() => {
                notify()
            })
        })
    })
})


Output (after 4 seconds):

Downloading file...
Processing file...
Compressing file...
Uploading file...
All done!

🔹 Key Problems in Callback Hell

Deeply nested code → hard to read

Difficult to handle errors

Hard to maintain or add new steps

🔹 5️⃣ Same thing with Promises (Cleaner)
function download(){
    return new Promise(resolve => {
        console.log('Downloading file...')
        setTimeout(resolve, 1000)
    })
}

function processFile(){
    return new Promise(resolve => {
        console.log('Processing file...')
        setTimeout(resolve, 1000)
    })
}

function compressFile(){
    return new Promise(resolve => {
        console.log('Compressing file...')
        setTimeout(resolve, 1000)
    })
}

function uploadFile(){
    return new Promise(resolve => {
        console.log('Uploading file...')
        setTimeout(resolve, 1000)
    })
}

download()
    .then(() => processFile())
    .then(() => compressFile())
    .then(() => uploadFile())
    .then(() => console.log('All done!'))


Output:

Downloading file...
Processing file...
Compressing file...
Uploading file...
All done!


✅ Flat, readable, easy to maintain.

🔹 6️⃣ Using async/await (Even cleaner)
async function runTasks(){
    await download()
    await processFile()
    await compressFile()
    await uploadFile()
    console.log('All done!')
}

runTasks()


Same output

Looks synchronous, but still async

Perfect for avoiding callback hell

🔹 Visual analogy:

Callback hell:

Download
  └─ Process
       └─ Compress
            └─ Upload
                 └─ Notify


Promise / async-await:

Download → Process → Compress → Upload → Notify


✅ Key takeaway:

Callback hell = nested callbacks, messy code

Solution = Promises or async/await

FP style = you can even use pipe / compose for async tasks

If you want, I can rewrite your 4-level callback hell into a FP-style reusable pipeline using HOF + closure — so even async tasks can be composed nicely.

Do you want me to do that?