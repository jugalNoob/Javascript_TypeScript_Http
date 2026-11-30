let data=[10 , 20  , 10]
let count=data.reduce((sum,e)=>{
    if(!sum.includes(e)){
        sum.push(e)
    }
    return sum

},[])

console.log(count)


data       sum        e       action
------------------------------------------------
[10,20,10] []         10      push(10)
[10,20,10] [10]       20      push(20)
[10,20,10] [10,20]    10      already exists


data
 ↓
10  → sum = []
       ↓
       [10]

20  → sum = [10]
       ↓
       [10,20]

10  → sum = [10,20]
       ↓
       [10,20]