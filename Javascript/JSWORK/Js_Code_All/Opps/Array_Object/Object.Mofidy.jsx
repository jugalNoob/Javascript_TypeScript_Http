//Array Object ------------------------>>>

let obj = [
  { name: 'jugal', age: 45 },
  { name:'kankia',age: {girls:45}},
  {name:'anku'  , age:23}
];

//update object  -------------------------->
obj[0].name='xxnx'
obj[1].age.girls=69

//object delete -------------------------------
// delete obj[0].name // single field
// delete obj[0] // full delete
console.log(obj)
console.log(obj[0].name)// get 




our code demonstrates Array of Objects CRUD operations.

let obj = [
  { name: 'jugal', age: 45 },
  { name:'kankia', age: { girls: 45 } },
  { name:'anku', age: 23 }
];

Memory:

obj
│
├── [0] → { name:'jugal', age:45 }
├── [1] → { name:'kankia', age:{ girls:45 } }
└── [2] → { name:'anku', age:23 }
1. Update
Update property
obj[0].name = 'xxnx';

Before:

{ name:'jugal', age:45 }

After:

{ name:'xxnx', age:45 }
Update nested property
obj[1].age.girls = 69;

Before:

{
  name:'kankia',
  age:{
    girls:45
  }
}

After:

{
  name:'kankia',
  age:{
    girls:69
  }
}
2. Read
console.log(obj[0].name);

Output:

xxnx
3. Delete
Delete one field
delete obj[0].name;

Result:

{
  age:45
}
Delete entire array element
delete obj[0];

Result:

[
  empty,
  { name:'kankia', age:{girls:69} },
  { name:'anku', age:23 }
]

Notice:

length = 3

delete does not shift indexes.

Better way to remove array item
obj.splice(0, 1);

Result:

[
  { name:'kankia', age:{girls:69} },
  { name:'anku', age:23 }
]

Now:

length = 2