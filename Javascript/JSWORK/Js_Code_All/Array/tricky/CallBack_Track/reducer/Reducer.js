1.

let data=[
    {name:'jugal' , status:true , age:18},
    {name:'karan' , status:false , age:20},
    {name:'nikhile' , status:true , age:25}
]

.reduce((sum,e)=>sum+e.age,0)
console.log(data)




let data = [1, 2, 3, 4];

let result = data.reduce((sum, e) => {
    if (e % 2 === 0) {
        sum.push(e );
    }

    return sum;
}, []);
console.log(result)

//check condtaion is and this is add even 
//1 1 this add need even 

because you gave:

}, []);
e = 1
1 % 2 === 0
false ❌
Nothing is added.
sum = []
e = 2
2 % 2 === 0
true ✅
Run:
sum.push(2 * 10);
So:
sum = [20]

// 2 .Reduse  Explain :::::::::::::

let data = [10, 20, 10, 30, 20, 40];

let result = data.reduce((sum, e) => {

    if (!sum.includes(e)) {
        sum.push(e);
    }

    return sum;

}, []);

console.log(result);

start
  ↓
sum = []

10 → includes? NO  → push → [10]
20 → includes? NO  → push → [10,20]
10 → includes? YES → skip
30 → includes? NO  → push → [10,20,30]
20 → includes? YES → skip
40 → includes? NO  → push → [10,20,30,40]

initial sum = []

e = 10
[] doesn't include 10
→ [10]

e = 20
[10] doesn't include 20
→ [10, 20]

e = 10
[10, 20] already includes 10
→ [10, 20]

e = 30
→ [10, 20, 30]

e = 20
already exists
→ [10, 20, 30]

e = 40
→ [10, 20, 30, 40]





3. Question :::::::::::
Exactly ✅ These two examples are doing the same basic thing.

1. Your reduce() example
let data = ['write', 'read'];

let result = data.reduce((sum, e) => {

    sum[e] = true;

    return sum;

}, {});

console.log(result);

The important part is:

sum[e] = true;

Here e becomes the current array value.

First iteration
e = "write"
sum = {}

sum[e] = true

is the same as:

sum["write"] = true;

So:

sum = {
    write: true
}
Second iteration
e = "read"

So:

sum["read"] = true;

Now:

sum = {
    write: true,
    read: true
}


4 . Rudener ::

let data = ['write' , 'read'];


let result = data.reduce((sum, e) => {

    sum[e]=true
    
    return sum

}, {});


let check=Object.values(result).every((e)=>{

    return e === true
})

console.log(check , 'juhakl')


6 .. .. .. 

