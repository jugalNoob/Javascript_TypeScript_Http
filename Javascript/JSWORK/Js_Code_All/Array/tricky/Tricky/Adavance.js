let data=['jugal' , 'karan' , 'jugal']

let res=data.reduce((sum,e)=>{

   
    sum[e]=(sum[e] ||0)+1

    return sum
},{})
console.log(res)

console.log(Object.entries(res))

let fl = Object.entries(res).filter(([name, count]) => {
  return name === 'karan';
});

console.log(Object.entries(fl)[0]);



1 .. Check Duplate  :::::::::::::::


let data = ['jugal', 'karan', 'jugal'];

let res = data.reduce((sum, e) => {

  if (sum[e]) {
    console.log('Duplicate found:', e);
  } else {
    sum[e] = 1;
  }

  return sum;
}, {});

console.log(res);


2 .  Remove Duplate  ::::::::::::::::


let data = ['jugal', 'karan', 'jugal'];

let res = data.reduce((sum, e) => {

    if(!sum.includes(e)){

        sum.push(e)
    }

    return sum
}, []);

console.log(res);
