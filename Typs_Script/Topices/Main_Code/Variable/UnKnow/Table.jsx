| Type      | Can use directly? | Need type check? | Safe? |
| --------- | ----------------- | ---------------- | ----- |
| `any`     | ✅ Yes             | ❌ No             | ❌ No  |
| `unknown` | ❌ No              | ✅ Yes            | ✅ Yes |


Think of it like this:


any = "I don't care." 🚫 No type checking.
unknown = "I don't know yet." ✅ Must check the type first.



any = "Trust me, I know what I'm doing."
unknown = "I don't know what this is, so check it before using it."



When to use unknown

Use it when the type is truly unknown, for example:

API responses
User input
JSON.parse()
External libraries


any
↓
No checking
↓
Anything is allowed
↓
Can cause runtime errors

unknown
↓
Must check first
↓
Safer
↓
Recommended