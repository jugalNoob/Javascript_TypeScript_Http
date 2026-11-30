function first(account){

    return function(number){

        return account * number
    }
}

const double =first(2)
console.log(double(5)) // 10
console.log(double(10)) // 30

function second(a,b){
    return a*b
}

console.log(second(5 , 2))
console.log(second(5 , 2))