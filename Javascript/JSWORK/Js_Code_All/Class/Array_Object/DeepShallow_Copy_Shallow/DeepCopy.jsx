// --- >> Shallow Copy 
let obj = structuredClone(data[0])
Deep copy (recommended for nested objects)
let data=[{name:'jugal', status:'active' , age:{user:45}} 
    , {name:'karan' , status:'inactive'}
    , {name:'anku' , status:'active'}
]


let obj = structuredClone(data[0]);

obj.age.user = 100;

console.log(obj);
console.log(data[0]);