Callback Hell

Callback Hell happens when many callbacks are nested inside each other.

The code becomes difficult to read, maintain, and debug.

Example
getUser(1, function(user) {

  getOrders(user.id, function(orders) {

    getPayment(orders[0].id, function(payment) {

      getInvoice(payment.id, function(invoice) {

        console.log(invoice);

      });

    });

  });

});
Visual Structure
getUser()
 └── getOrders()
      └── getPayment()
           └── getInvoice()
                └── console.log()

This shape is often called the "Pyramid of Doom".

Real-World Example

Imagine:

Get User
Get User Orders
Get Payment Details
Get Invoice
Send Email
getUser(id, function(user) {

  getOrders(user.id, function(orders) {

    getPayment(orders[0].id, function(payment) {

      sendEmail(payment, function() {

        console.log("Email Sent");

      });

    });

  });

});

Each step depends on the previous step.

Why is Callback Hell Bad?
1. Hard to Read
a(function() {
  b(function() {
    c(function() {
      d(function() {
      });
    });
  });
});
2. Hard to Debug

Finding which callback failed becomes difficult.

3. Error Handling is Messy
getUser(id, function(err, user) {
  if (err) return console.log(err);

  getOrders(user.id, function(err, orders) {
    if (err) return console.log(err);

    getPayment(orders[0].id, function(err, payment) {
      if (err) return console.log(err);
    });
  });
});
Solution 1: Promises
getUser(1)
  .then(user => getOrders(user.id))
  .then(orders => getPayment(orders[0].id))
  .then(payment => getInvoice(payment.id))
  .then(invoice => console.log(invoice))
  .catch(err => console.log(err));

Much cleaner.

Solution 2: Async/Await
async function process() {
  try {
    const user = await getUser(1);

    const orders = await getOrders(user.id);

    const payment = await getPayment(orders[0].id);

    const invoice = await getInvoice(payment.id);

    console.log(invoice);

  } catch (err) {
    console.log(err);
  }
}

process();

This looks almost like normal synchronous code.

Interview Answer

Callback Hell is a situation where multiple asynchronous callbacks are nested inside each other, making code difficult to read, maintain, and handle errors. It is usually solved using Promises or async/await.

Easy Memory Trick
Callback Hell
=
Callback inside Callback
inside Callback
inside Callback
Problem:
Readability ↓
Maintainability ↓
Error Handling ↓

Solution:
Promises
Async/Await