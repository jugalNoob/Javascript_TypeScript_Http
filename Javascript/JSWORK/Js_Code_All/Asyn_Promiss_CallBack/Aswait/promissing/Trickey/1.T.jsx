
//Trickey question reace condiation

const test=()=>new Promise((res,rej)=>{

    let age=18
        setTimeout(()=>{
            if(age > 18){
                res(age)
            }else{
                rej('error')
            }
        })
     
 
})

const test1=()=>new Promise((res,rej)=>{
    let age=18
    if(age > 17){
        res(age)
    }else{
        rej('error')
    }
})


Promise.race([test() , test1()]).then((result) => {
    console.log(result)
}).catch((err) => {
    console.log(err)
});


Call Stack
---------
test()
test1()

test1 -> resolve(18)

Microtask Queue
---------------
then(console.log)

Macrotask Queue
---------------
setTimeout callback from test()

Output:
18



//// -------------------------->>>

const arr = [10, 20, 30, 40];

const t = async () => {
    const result = arr.map(async (ele) => {
        return ele * 2;
    });

    return await Promise.all(result);
};

t().then(console.log);



:::::::::::::::::::::---------------------------->>


11. Parallel vs Sequential
Sequential
const a = await test();
const b = await test1();

Runs one after another.

Parallel
const [a, b] = await Promise.all([
    test(),
    test1()
]);

Runs both together.

Interviewers often ask which is faster.



:::::::::::::------------------->>

console.log('start');

setTimeout(() => console.log('timeout'));

Promise.resolve()
    .then(() => console.log('promise1'))
    .then(() => console.log('promise2'));

console.log('end');
