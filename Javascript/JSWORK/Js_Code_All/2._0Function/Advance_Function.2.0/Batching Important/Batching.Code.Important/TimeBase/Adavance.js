let batch = [];
let size_batch = 5;

let timer = null;

function sendBatch() {

    if (batch.length === 0) {
        return;
    }

    console.log("🔥 Sending Batch:", batch);

    batch = [];

    // Timer is finished
    timer = null;
}

function startTimer() {

    if (timer !== null) {
        return;
    }

    timer = setTimeout(() => {

        console.log("⏰ Timer finished");

        sendBatch();

    }, 3000);
}

function addToBatch(item) {

    batch.push(item);

    console.log("Added:", item);
    console.log("Current Batch:", batch);

    // Start timer when first item arrives
    if (batch.length === 1) {
        startTimer();
    }

    // Size condition
    if (batch.length >= size_batch) {

        console.log("📦 Batch size reached");

        clearTimeout(timer);

        timer = null;

        sendBatch();
    }
}

let x = 0;

setInterval(() => {

    addToBatch(x++);

}, 1000);