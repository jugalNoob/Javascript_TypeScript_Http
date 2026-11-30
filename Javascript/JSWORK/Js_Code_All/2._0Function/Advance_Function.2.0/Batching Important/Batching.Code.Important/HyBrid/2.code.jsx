console.log('jugal sharma')

let batch_size = 5
let batch_time = 5000

let batching = []
let timer = null

function addbatching(item) {

    batching.push(item)

    console.log('Added:', item)

    // Flush immediately if batch full
    if (batching.length >= batch_size) {
        flushBatch()
    }

    // Start timer only once
    if (!timer) {

        timer = setTimeout(() => {

            flushBatch()

        }, batch_time)
    }
}

function flushBatch() {

    if (batching.length === 0) {
        return
    }

    let currentBatch = [...batching]

    batching = []

    clearTimeout(timer)

    timer = null

    try {

        console.log('DB Insert:', currentBatch)

        // await DB.insertMany(currentBatch)

    } catch (error) {

        console.log('Insert Failed:', error)

        // restore failed data
        batching.unshift(...currentBatch)
    }
}


// Testing

setTimeout(() => addbatching(45), 1000)

setTimeout(() => addbatching(55), 2000)

setTimeout(() => addbatching(65), 3000)



1 sec -> [45]
2 sec -> [45,55]
3 sec -> [45,55,65]

No more data comes.

After 5 sec timer:
flushBatch()

DB Insert: [45,55,65]
//#endregion



Flow explanation:

1 sec -> [45]
2 sec -> [45,55]
3 sec -> [45,55,65]

No more data comes.

After 5 sec timer:
flushBatch()

DB Insert: [45,55,65]

Now understand the 2 batching conditions:

1️⃣ Batch Size Condition
if (batching.length >= batch_size)

If array becomes:

[1,2,3,4,5]

Immediately send to DB.

Used when traffic is HIGH.

2️⃣ Batch Time Condition
setTimeout(() => {
   flushBatch()
}, batch_time)

If traffic is LOW:

[45]
[45,55]
[45,55,65]

and batch never reaches size 5,
then after 5 seconds it still sends data.

Otherwise data would wait forever.