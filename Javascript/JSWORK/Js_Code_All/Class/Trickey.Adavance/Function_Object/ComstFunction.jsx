5. Arrow Function this Problem
let obj = {

    name:'jugal',

    getName:()=>{

        return this.name
    }
}

console.log(obj.getName())