1. Array type aliases
2. Typed arrays / array of objects
3. map() with TypeScript types
4. Record<K, V>
5. reduce() + Record


1. type UserNames = string[]
        ↓
   Custom array type


2. type User = {...}
   User[]
        ↓
   Array of typed objects


3. map()
   User[] → string[]
   User[] → NewObject[]


4. Record<K, V>
   Creates typed key/value object


5. reduce<Record<K, V>>()
   Array → typed lookup object