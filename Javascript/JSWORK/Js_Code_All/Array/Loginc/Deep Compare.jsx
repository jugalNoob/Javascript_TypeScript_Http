✅ Deep Compare Function
function deepEqual(a, b){
    if(a === b) return true

    if(typeof a !== 'object' || typeof b !== 'object' || a === null || b === null){
        return false
    }

    let keysA = Object.keys(a)
    let keysB = Object.keys(b)

    if(keysA.length !== keysB.length) return false

    for(let key of keysA){
        if(!deepEqual(a[key], b[key])) return false
    }

    return true
}

✅ Usage
console.log(deepEqual([1,2], [1,2])) // true
console.log(deepEqual({a:1}, {a:1})) // true

🎯 Interview Difference

| Type    | Meaning         |
| ------- | --------------- |
| Shallow | Reference check |
| Deep    | Value check     |




💡 Interview One-Liner

“Deep comparison checks nested values recursively, while shallow comparison only checks references.”

🚀 Pro Tip

For simple cases:

JSON.stringify(a) === JSON.stringify(b)


⚠️ But not perfect (order matters)

If you want next level:

🔥 Write deep clone (very common)
🔥 Immutable data structures
🔥 Lodash isEqual implementation





let data=
[{name:'jugal' , age:20} ,
{name:'anku' , age:25} 
,{name:'nikhile' , age:15}]

.filter(e=>e.age > 15  && e.name == 'anku')
.reduce((sum,e)=>sum+e.age,0)
console.log(data)