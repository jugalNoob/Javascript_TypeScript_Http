
11. Destructuring Loses this
let obj = {

    name:'jugal',

    getName(){

        return this.name
    }
}

let {getName} = obj

console.log(getName())

Output:

undefined

Method detached from object.

Memory Trick
obj.getName()
    ↑
Object exists
    ↓
this = obj ✅
getName()
   ↑
No object
   ↓
this lost ❌

That's the main re



12. Fix Using bind


let fn = obj.getName.bind(obj)

console.log(fn())

Output:

jugal
