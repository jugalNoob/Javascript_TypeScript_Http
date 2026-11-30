Interview Trick
[].reduce((a, b) => a + b);

❌ Error

Because there is no first element to use as sum.

But:

[].reduce((a, b) => a + b, 0);

✅ Works

Result:

0

That's one of the main reasons many developers always provide an initial value.



let data5=[10 ,, 30].reduce((sum,e)=>e)
console.log(data5)
let data6=[10 ,, 30].reduce((sum,e)=>sum)
console.log(data6)


:::::::::::::::::::::::::::::::::::::::::------------------::




let data=[10 , 20 , 30 , 40]

const io=data.reduce((sum,e)=>{

    sum[e]=(sum[e]||0)+1
return sum
},{})

console.log(io)



Tricky Interview Example
let data = ["J", "U", "G", "A", "L"];

console.log(
  data.reduce((a, b) => a + b)
);

Output:

"JUGAL"
console.log(
  data.reduceRight((a, b) => a + b)
);

Output:

"LAGUJ"

Because the order matters for strings.