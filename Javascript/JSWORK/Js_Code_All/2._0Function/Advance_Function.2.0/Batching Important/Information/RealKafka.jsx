Real Kafka Consumer Flow

Large systems:

Consumer polls messages
↓
Store in batch
↓
When threshold reached
↓
Bulk write
↓
Commit offset

Very common scalable architecture.