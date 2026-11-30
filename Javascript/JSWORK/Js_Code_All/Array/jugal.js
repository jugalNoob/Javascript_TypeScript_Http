const obj=[{producer:'sumsang' , total:1} , {producer:'iphone',total:1}]


const ma=obj.map((e)=>{

    return {
        ...obj,
        total:e.total+1
    }
})

console.log(ma)



const ma = obj.map((e) => ({
    ...e,
    total: e.producer === 'iphone' ? e.total + 1 : e.total
}));

// const test = ['status', 'pending', 'complete'];

// switch (test[1]) {

//     case 'status':
//         console.log('status');
//         break;

//     case 'pending':
//         console.log('pending');
//         break;

//     case 'complete':
//         console.log('complete');
//         break;

//     default:
//         console.log('Invalid status');
// }

// let result=tab.splice(0  , 0 , 'jugal')
// console.log(result)
// console.log(tab)

// .map(e=>e)

// console.log(tab)




// console.log(data[0].name.includes(search))
// console.log(data[0].e.includes(search))










//#endreg
// data[0]='jugal'
// data[1]='karan'
// console.log(data)

// console.log(data[0])
// console.log(data[data.length-1])
// console.log(data[Math.floor(data.length/2)])


