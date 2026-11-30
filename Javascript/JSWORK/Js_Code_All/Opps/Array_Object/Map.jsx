let obj=[{name:'jugal' , age:45} , {name:'anku'}]

.map(el=>({names:el.name}))
console.log(obj)



Create New Modified Array (map)
let updated = obj.map(user => ({
    ...user,
    active: true
}));

console.log(updated);

Result:

[
  { name:'xxnx', age:45, active:true },
  { name:'kankia', age:{girls:69}, active:true },
  { name:'anku', age:23, active:true }
]