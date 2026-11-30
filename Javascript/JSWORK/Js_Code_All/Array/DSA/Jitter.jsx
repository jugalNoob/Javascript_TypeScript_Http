function jitteraround(base=1000 , attemp,max=10000){

    let basej=base *Math.pow(2,attemp)

    let checkmin=Math.min(basej , max)

    let checkrandom=Math.floor(Math.random() * checkmin)

    return checkrandom

}


for(let i=0; i<10; i++){

    let start=jitteraround(1000 , i , 10000)

    console.log(start)
}