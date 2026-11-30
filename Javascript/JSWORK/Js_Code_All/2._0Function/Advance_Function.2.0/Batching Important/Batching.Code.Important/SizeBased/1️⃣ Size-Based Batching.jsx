1️⃣ Size-Based Batching

Send data when batch reaches fixed size.

Example:

Collect 100 records
↓
Send to DB
Code


let batch = [];
let size_batch = 5;

function batchSize(item) {

  batch.push(item);

  if (batch.length >= size_batch) {

    console.log("🔥 Batch full:", batch);

    // send batch
    batch = [];
  }
}

function test() {

  for (let i = 0; i < 6; i++) {
    batchSize(i);
  }

  console.log("🔥 Remaining Batch:", batch);
}

test();