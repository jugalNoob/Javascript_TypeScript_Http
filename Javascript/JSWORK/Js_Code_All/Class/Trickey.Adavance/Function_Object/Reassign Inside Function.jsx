
29. Reassign Inside Function
function change(data){

    data = {
        name:'aman'
    }
}

let obj = {
    name:'jugal'
}

change(obj)

console.log(obj.name)

Output:

jugal

Only local reassignment happened.