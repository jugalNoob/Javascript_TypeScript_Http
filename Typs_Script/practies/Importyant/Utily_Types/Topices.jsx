| Utility                         | Real-world use                                                                   |
| ------------------------------- | -------------------------------------------------------------------------------- |
| `Partial<User>`                 | Update a user when only some fields are sent (`PATCH` request).                  |
| `Pick<User, "name" \| "email">` | Return only specific fields to the client.                                       |
| `Omit<User, "password">`        | Hide sensitive fields like passwords before sending a response.                  |
| `Record<string, number>`        | Store maps such as student marks, product prices, or username-to-score mappings. |


Interview Memory Trick
Partial
↓
Everything optional

Pick
↓
Take only these

Omit
↓
Remove these

Record
↓
Dictionary (Key → Value)