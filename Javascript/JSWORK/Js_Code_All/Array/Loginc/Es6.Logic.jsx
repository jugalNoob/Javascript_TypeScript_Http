let data=[{name:'jugal' , statu:'true' , age:18} 
    , {name:'karan' , status:'false' , age:17 , }
]


console.log(data[0])


//Multi Filed cHECING Important 

// const [{ name, age }] = data;

// console.log(name); // jugal
// console.log(age);  // 18


// // ::::::::----->>

// const [, { name, age }] = data;

// console.log(name); // karan
// console.log(age);  // 17


// //Full Single Filed  ::::::::::::::::-------->>


// const [{ name: names1 }, { name: names2 }] = data;

// console.log(names1); // jugal
// console.log(names2); // karan

const firstName = data[0].name;
const secondName = data[1].name;