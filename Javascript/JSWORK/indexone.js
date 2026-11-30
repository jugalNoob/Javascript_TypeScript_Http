
function one(){
    return 2
}

function two(x){
    return x*2
}

const result=two(one())
console.log(result)


// let data={
//     name:'jugal',
//     roll:45,
//     end:{
//         school:'raina schcool'
//     }
// }
  
// console.log(data.name)
// console.log(data?.end?.school ?? 'defulet value')


// console.log((2 + 2) * 2  + (5 + 10))

// console.log(4 * 2 + 14 / 2 == 2 + true)

// Step 1: Operator precedence

// * and / run before + and ==


// [2, 1, 7] → 10
// [1, 7, 8] → 16  ✅ max
// [7, 8, 1] → 16
// [8, 1, 2] → 11



// let data=[10 , 20 , 30 , 40 , undefined , -1]
// .filter((elem)=> (elem > 0  && typeof elem === 'number' ? elem : 0))
// console.log(data)


// let data = [10, 20, 30, 40, undefined, -1]
//   .filter((elem) => elem > 0 && typeof elem === 'number'  && elem < 30);

// console.log(data);



// const isValidNumber = (n) => Number.isFinite(n) && n > 0 && n < 30;

// const data = [10, 20, 30, 40, undefined, -1].filter(isValidNumber);

// console.log(data); // [10, 20]


// OneP()
//   .then((data) => {
//     console.log(data)
//     return TwoP()
//   })
//   .then((data) => {
//     console.log(data)
//   })
//   .catch((error) => {
//     console.log(error , 'jugal')
//   })


// console.log('jugal')
// const OneP=()=>new Promise((res,rej)=>{
//     res('jugal sharma')
// })


// const TwoP=()=>new Promise(()=>{
//     res('jugal sharma')
// })


// OneP
// .then((data)=>{
// console.log(data)
// }).catch((err)=>{
//     console.log(err)
// })

