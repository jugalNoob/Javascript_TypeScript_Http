Visual Architecture
Kafka
  ↓
Consumer
  ↓
Temporary Memory Array
  ↓
100 Records Collected
  ↓
MongoDB insertMany()
Why Not Insert One By One?

Because:

DB connection cost
Network cost
Disk write cost
Transaction cost

happens every insert.

Very expensive.

Example

Without batching:

1000 messages
=
1000 inserts

With batching:

1000 messages
=
10 bulk inserts

Huge performance improvement.