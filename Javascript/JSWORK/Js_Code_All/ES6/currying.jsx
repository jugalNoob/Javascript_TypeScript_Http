2️⃣ Correct way to return all values
Option 1: Return as array
const test = (a) => (b) => (c) => [a, b, c];

console.log(test(10)(20)(30)); // [10, 20, 30]

Option 2: Return as object (more readable in real apps)
const test = (a) => (b) => (c) => ({ a, b, c });

console.log(test(10)(20)(30)); // { a: 10, b: 20, c: 30 }

3️⃣ Why currying is useful
Breaks functions into small single-argument functions
Useful for middleware, API composition, partial application
Perfect in Node.js with Redis/Kafka pipelines
🔹 Real-world Node.js Example with Currying
const publishEvent = (topic) => (producer) => (data) => {
  producer.send({
    topic,
    messages: [{ value: JSON.stringify(data) }]
  });
};

// Usage
const orderEvent = publishEvent("order.created")(kafkaProducer);
orderEvent({ orderId: 123 }); // sends to Kafka


✅ Currying makes event pipelines reusable and modular.