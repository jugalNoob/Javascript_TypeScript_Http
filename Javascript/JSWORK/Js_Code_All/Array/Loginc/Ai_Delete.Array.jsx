3. ::::::::::::::::::::::


const messages = [
  { question: "What is Redis?" },
  { question: "What is Kafka?" }
];

const question = "What is Redis?";

const exist = messages.some((e) => {
  return e.question === question;
});

if (!exist) {
  messages.push({ question });
}

console.log(exist);
console.log(messages);





// console.log(data[0].name.includes(search))
// console.log(data[0].e.includes(search))


:::::::::::::::::::::::::::::::::::::::::::::

let data=[10 , 20 , 30 , 40 , 50 , 60]


// if(data.length >= 6){ //if graten len is 6 delete my old data

//     console.log(data.slice(3 )) //delete old data
// }


data.push(70)
data.push(80)
data.push(90)

if(data.length >= 6 ){

    let result=data.splice(0 , 3)
    console.log(result)// this is delete value
    console.log(data)  // this my orginal array value
}


console.log(data)






| Method                | Deletes       | Changes Length |
| --------------------- | ------------- | -------------- |
| `pop()`               | Last element  | ✅              |
| `shift()`             | First element | ✅              |
| `splice(index,count)` | Any position  | ✅              |
| `delete arr[i]`       | Value only    | ❌              |
| Manual loop + length  | Any position  | ✅              |




//Delet Logic 

let data=[10 , 20 , 30 , 40]
data.pop() //last vaule 
data.shift()//first vaule Delete 
console.log(data)

//--->>Deley By Indexing ::::::::::::


//delete By Inding 
let data=[10 , 20 , 30 , 40]
data.splice(1 , 2) // delete 20 30
data.splice(1 , 1)// delete 20
data.splice(0 , 1)//delete 10
console.log(data)



//Delete Loop ing delete



//delete By Inding 
let data=[10 , 20 , 30 , 40]
let del=1
for(let i=del; i<data.length; i++){
    data[i]=data[i+1]

}

data.length=data.length-1
console.log(data)


::::::::::::::::::::::::::::::::


Your examples are correct. Here's what each deletion method is doing.

1. pop() and shift()
let data = [10, 20, 30, 40]

data.pop()    // removes last element
data.shift()  // removes first element

console.log(data)

Output:

[20, 30]
How it works
pop()   => removes from end
shift() => removes from beginning##


2. Delete by Index using splice()
let data = [10, 20, 30, 40]

data.splice(1, 2)

console.log(data)

Output:

[10, 40]

Explanation:

splice(startIndex, deleteCount)

splice(1,2)

Index: 0  1  2  3
Value:10 20 30 40
         ↑  ↑
      delete these

Delete only 20

data.splice(1,1)

Output:

[10,30,40]

Delete only 10

data.splice(0,1)

Output:

[20,30,40]



3. Manual Delete Logic (Interview Style)
let data = [10, 20, 30, 40]

let del = 1

for(let i = del; i < data.length; i++){
    data[i] = data[i + 1]
}

data.length = data.length - 1

console.log(data)

Output:

[10, 30, 40]
Step-by-step

Initial:

[10, 20, 30, 40]
      ↑
    delete index 1

Loop:

data[1] = data[2]
[10, 30, 30, 40]

Then:

data[2] = data[3]
[10, 30, 40, 40]

Reduce length:

data.length = 3

Result:

[10, 30, 40]
Interview Question: Why not use delete?
let data = [10, 20, 30, 40]

delete data[1]

console.log(data)

Output:

[10, empty, 30, 40]

Length:

console.log(data.length) // 4

delete removes the value but does not shift elements and does not reduce array length.

So for arrays, prefer:

splice()

instead of:

delete