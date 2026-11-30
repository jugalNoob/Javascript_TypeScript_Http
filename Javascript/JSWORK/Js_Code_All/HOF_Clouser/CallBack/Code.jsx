3️⃣ Multiple callbacks
function downloadFile(startCallback, finishCallback){
    startCallback() // called immediately
    setTimeout(() => {
        console.log('Download finished')
        finishCallback() // called after delay
    }, 1000)
}

downloadFile(
    () => console.log('Download started'),
    () => console.log('User notified')
)


Output:

Download started
Download finished
User notified


Explanation:

First callback → runs immediately

Second callback → runs after download completes

✅ This is common in event handling or async programming

4️⃣ Callback chaining (nested callbacks)
function download(callback){
    setTimeout(() => {
        console.log('Downloading...')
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

Downloading...
Processing file...
All done!


Explanation:

First async download runs

After it completes, process runs

After process, notify runs

✅ This is classic callback hell pattern

5️⃣ Modern alternative: Promises (cleaner than callbacks)
function download(){
    return new Promise(resolve => {
        console.log('Downloading...')
        setTimeout(() => resolve('Download finished'), 1000)
    })
}

function processFile(){
    return new Promise(resolve => {
        console.log('Processing file...')
        setTimeout(() => resolve('Processing done'), 1000)
    })
}

download()
    .then(() => processFile())
    .then(() => console.log('All done!'))


Output:

Downloading...
Processing file...
All done!


✅ Promises make chaining async tasks easier than nested callbacks.

🔹 Summary of callbacks

Callbacks = function passed to another function to run later

Useful for async operations (setTimeout, API calls, events)

Can chain callbacks, but too many → callback hell

Modern JS prefers Promises / async-await for readability