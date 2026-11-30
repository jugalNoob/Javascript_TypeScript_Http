Real Backend Example

Imagine an order system.

enum OrderStatus {

    Pending = "PENDING",

    Shipped = "SHIPPED",

    Delivered = "DELIVERED"
}

Use

let order = OrderStatus.Pending;

console.log(order);

Output

PENDING

Later

order = OrderStatus.Shipped;

Then

order = OrderStatus.Delivered;

This prevents invalid values like "Shiped" or "Done".