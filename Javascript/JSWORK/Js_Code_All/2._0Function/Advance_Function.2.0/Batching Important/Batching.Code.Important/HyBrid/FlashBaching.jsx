function flushBatch() {

    // 1. Check if batch is empty
    if (batching.length === 0) {
        return
    }

    // 2. Copy all current batch data
    let currentBatch = [...batching]

    // 3. Clear original batch
    batching = []

    // 4. Stop old timer
    clearTimeout(timer)

    // 5. Reset timer variable
    timer = null

    try {

        // 6. Send copied data to DB
        console.log('DB Insert:', currentBatch)

        // await DB.insertMany(currentBatch)

    } catch (error) {

        console.log('Insert Failed:', error)

        // 7. Restore failed data back to queue
        batching.unshift(...currentBatch)
    }
}



Now step-by-step internal flow.

Initial State
batching = [45,55,65]

timer = some timeout id
1️⃣ Check Empty Batch
if (batching.length === 0) {
    return
}

Meaning:

[]

If no data exists,
stop function immediately.

Otherwise continue.

2️⃣ Copy Current Data
let currentBatch = [...batching]

This creates NEW ARRAY.

Before:

batching = [45,55,65]

After:

currentBatch = [45,55,65]

Why copy?

Because next step clears original queue.

Without copying:

let currentBatch = batching

Both variables point SAME memory.

Then:

batching = []

could create problems in async systems.

So companies usually create safe copy.

3️⃣ Clear Main Queue
batching = []

Now:

batching = []

Why?

Because while DB insert is happening,
new requests can continue entering queue.

Example:

OLD DATA:

currentBatch = [45,55,65]

NEW REQUESTS ARRIVE:

batching = [75,85]

This is very important in scalable systems.

4️⃣ Stop Old Timer
clearTimeout(timer)

Suppose timer was:

timer = 123

Node.js internally scheduled:

setTimeout(flushBatch, 5000)

If batch already flushed,
old timer should be cancelled.

Otherwise duplicate flush can happen.

5️⃣ Reset Timer
timer = null

Meaning:

"No timer currently running"

So next incoming request can create new timer.

6️⃣ Insert Into Database
console.log('DB Insert:', currentBatch)

Real version:

await DB.insertMany(currentBatch)

Example:

DB Insert: [45,55,65]

This sends batch together.

Instead of:

insert(45)
insert(55)
insert(65)

single bulk insert is faster.

7️⃣ Error Recovery
batching.unshift(...currentBatch)

Suppose DB failed.

Then restore data back.

Example:

currentBatch = [45,55,65]

After:

batching = [45,55,65]

Meaning:

"retry later"

Real Backend Architecture Flow
API Request
    ↓
Queue / Batch Array
    ↓
flushBatch()
    ↓
Bulk DB Insert
    ↓
MongoDB / PostgreSQL

This pattern is used in:

Kafka batching
Redis pipelines
BullMQ workers
Elasticsearch bulk insert
Analytics systems
Notification systems
Logging systems
Important Concept

This line is VERY important:

batching = []