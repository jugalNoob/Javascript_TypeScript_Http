let one=0
function test(){

  return one++
}

console.log(test())
console.log(test())
console.log(test())


function clous(){

  let x=0

  return function(){
    return x++
  }
}

let main=clous()
console.log(main())
console.log(main())
console.log(main())
