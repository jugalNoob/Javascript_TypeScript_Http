// CRUD Operations (Create, Read, Update, Delete)

//Curd opration  
let data=[
      {name:'jugal', status:'active' , age:{user:45}} 
    , {name:'karan' , status:'inactive'}
    , {name:'anku' , status:'active'}
]

// --- >><><><> Push  new value 

ob[0].status = true;


data[0].age.user=100



// =====================
// UPDATE
// =====================
data[0].name = 'jugalsharma';


// =====================
// DELETE
// =====================
delete data[2].name;


// =====================
// READ (GET)
// =====================
console.log(data[0].name);   // jugalsharma


// =====================
// CREATE (ADD NEW PROPERTY)
// =====================
data[2].names = 'anku';   // Adds a new property "names"


console.log(data);



| Operation  | Example                                      | Description          |
| ---------- | -------------------------------------------- | -------------------- |
| **Create** | `data.push({name:'Rahul', status:'active'})` | Add a new object     |
| **Read**   | `console.log(data[0].name)`                  | Get data             |
| **Update** | `data[0].name = 'jugalsharma'`               | Modify existing data |
| **Delete** | `delete data[2].name`                        | Remove a property    |
