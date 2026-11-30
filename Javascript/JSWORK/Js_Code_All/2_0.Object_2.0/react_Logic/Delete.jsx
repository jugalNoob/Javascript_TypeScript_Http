let data = [{ name: 'jugal' }, { name: 'karan' }];

let search = 'jugal';

const del = data.filter((e) => {
  return e.name !== search;
});

console.log(del);



3 . 


let data = [{ name: 'jugal' }, { name: 'karan' }];


let data = [{ name: 'jugal' }, { name: 'karan' }];

let result=data.splice(0 , 1 , {name:'jugal sharma'})

console.log(result)

console.log(data)






2 . 
let obj={name:'jugal'}

obj.name='jugal sharma'
console.log(obj)