Yes — exactly.

This is called:

Batch Processing

Meaning:

Collect many records first
↓
Write together

instead of:

1 insert
1 insert
1 insert
1 insert

Your Flow

Consumer receives messages
        ↓
Store temporarily in array
        ↓
When array size becomes 100
        ↓
Bulk insert into DB
        ↓
Clear batch

Correct.


Why This Is Important

Because database calls are expensive.

Without Batching

Imagine:

100,000 Kafka messages

Without batching:

100,000 DB inserts

Very slow.

High CPU.

High network cost.

With Batching
100 records together

Then:

100,000 / 100
=
1000 DB operations only

MUCH faster.


