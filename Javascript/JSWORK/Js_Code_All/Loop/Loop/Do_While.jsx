
let i=0

do {
    console.log(i++)
    console.log(i)
    
} while (i<5);


| Feature                | `for` loop                          | `while` loop                     | `do…while` loop        |
| ---------------------- | ----------------------------------- | -------------------------------- | ---------------------- |
| Condition check        | Before every iteration              | Before every iteration           | **After** iteration    |
| Executes at least once | ❌ No                                | ❌ No                             | ✅ **Yes**              |
| Best use case          | Known number of times               | Condition-based                  | Must run at least once |
| Loop control location  | Init, condition, update in one line | Condition outside, update inside | Condition after body   |
| Risk of infinite loop  | Low                                 | Medium                           | Medium                 |
| Common use             | Arrays, counters                    | Waiting/retry logic              | Menus, user input      |
| Readability            | ⭐⭐⭐                                 | ⭐⭐                               | ⭐⭐                     |
| Interview favorite     | ⭐⭐⭐⭐                                | ⭐⭐⭐                              | ⭐⭐                     |
