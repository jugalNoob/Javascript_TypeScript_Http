| Time (ms) | `now - lastRun`    | Action              | Output            |
| --------- | ------------------ | ------------------- | ----------------- |
| 0         | 0 - 0 = 0          | < 2000 → skip check | ✅ Call 1 executed |
| 500       | 500 - 0 = 500      | < 2000 → skipped    | ⏳ skipped         |
| 1000      | 1000 - 0 = 1000    | < 2000 → skipped    | ⏳ skipped         |
| 1500      | 1500 - 0 = 1500    | < 2000 → skipped    | ⏳ skipped         |
| 2000      | 2000 - 0 = 2000    | ≥ 2000 → run        | ✅ Call 5 executed |
| 2500      | 2500 - 2000 = 500  | < 2000 → skipped    | ⏳ skipped         |
| 3000      | 3000 - 2000 = 1000 | < 2000 → skipped    | ⏳ skipped         |
| 4000      | 4000 - 2000 = 2000 | ≥ 2000 → run        | ✅ Call 7 executed |
