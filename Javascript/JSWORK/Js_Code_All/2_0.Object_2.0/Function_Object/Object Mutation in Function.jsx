28. Object Mutation in Function


function change(data){

    data.name = 'aman'
}

let obj = {
    name:'jugal'
}

change(obj)

console.log(obj.name)

Output:

aman

Because object reference passed.
