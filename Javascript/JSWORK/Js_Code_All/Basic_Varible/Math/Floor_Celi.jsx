Perfect topic 🔥
This is a classic system-design + interview trap.
I’ll explain when to use Math.ceil() vs Math.floor(), with real production scenarios, rules, and decision logic.



🔷 Core Difference (1-Line)

| Method          | What it does                 |
| --------------- | ---------------------------- |
| `Math.floor(x)` | Rounds **DOWN** (towards −∞) |
| `Math.ceil(x)`  | Rounds **UP** (towards +∞)   |


Math.floor(1.1) // 1
Math.ceil(1.1)  // 2
🧠 System-Design Decision Rule (VERY IMPORTANT)

Ask this question first:

❓ Is under-count safer or is over-count safer?

| If safer to…      | Use            |
| ----------------- | -------------- |
| Not exceed limit  | `Math.floor()` |
| Not miss anything | `Math.ceil()`  |



1️⃣ Pagination System (Most Common)
🧩 Problem

100 items, page size = 10

❌ Wrong
Math.floor(95 / 10) // 9 ❌ (last page lost)

✅ Correct
Math.ceil(95 / 10) // 10

🧠 Why ceil?

You must show the last page, even if partially filled.

✔️ Rule:

Pagination → ALWAYS Math.ceil()

2️⃣ Rate Limiting / Throttling
🧩 Problem

Calculate allowed requests per second.

❌ Risk

Over-allowing traffic.

✅ Use Math.floor()
allowedRPS = Math.floor(requests / seconds);

🧠 Why floor?

Never allow extra requests.

✔️ Rule:

Limits & quotas → Math.floor()

3️⃣ Billing & Payments (CRITICAL)
🧩 Problem

User used 2.1 GB data.

❌ Dangerous
Math.floor(2.1) // 2 (revenue loss)

✅ Correct
Math.ceil(2.1) // 3

🧠 Why ceil?

You charge for any partial usage.

✔️ Rule:

Billing → Math.ceil()

4️⃣ Inventory / Stock Allocation
🧩 Problem

Distribute items evenly.

❌ Over-promise
Math.ceil(items / users)

✅ Safe
Math.floor(items / users)

🧠 Why floor?

Never promise more stock than available.

✔️ Rule:

Resource distribution → Math.floor()

5️⃣ Kafka Partitions / Load Distribution (Your Area 💪)
🧩 Problem

Distribute messages across partitions.

✅ Use Math.floor()
const partition = Math.floor(hash(key) % partitions);

🧠 Why?

Avoid overflow

Deterministic mapping

✔️ Rule:

Hashing / partitioning → Math.floor()

6️⃣ Time Bucketing / Analytics
🧩 Problem

Group timestamps into minute buckets.

❌ Wrong
Math.ceil(time / 60000)

✅ Correct
Math.floor(time / 60000)

🧠 Why?

Events belong to the current bucket, not the next.

✔️ Rule:

Time bucketing → Math.floor()

7️⃣ UI Display (Progress Bars)
🧩 Problem

Show progress to user.

✅ Use Math.ceil()
Math.ceil((completed / total) * 100) + "%";

🧠 Why?

User prefers seeing progress completed earlier.

✔️ Rule:

UX optimism → Math.ceil()

🔥 Interview Gold Decision Table

| Scenario           | Use            |
| ------------------ | -------------- |
| Pagination         | `Math.ceil()`  |
| Billing            | `Math.ceil()`  |
| Rate limiting      | `Math.floor()` |
| Inventory          | `Math.floor()` |
| Kafka partitioning | `Math.floor()` |
| Analytics buckets  | `Math.floor()` |
| UI progress        | `Math.ceil()`  |


🧠 30-Second Interview Answer

“I use Math.ceil() when missing data is unacceptable, like pagination or billing.
I use Math.floor() when exceeding limits is dangerous, like rate limiting, inventory, or partitioning.”

❗ Common Production Bug
Math.floor(-1.2) // -2 ❗
Math.ceil(-1.2)  // -1


👉 Always consider negative numbers.