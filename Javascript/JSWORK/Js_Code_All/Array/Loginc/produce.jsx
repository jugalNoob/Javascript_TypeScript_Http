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