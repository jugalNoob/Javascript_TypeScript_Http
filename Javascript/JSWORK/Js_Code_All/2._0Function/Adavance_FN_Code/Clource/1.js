
// Correct. main and two do NOT share the same x value. ✅

function out(){

    let x=0


  return {
    plue : function(){
        return ++x
    },

    mins: function(){
        return x--
    }
  }

}

let main=out()
console.log(main.plue()); // 1
console.log(main.plue()); // 2

let two=out()
console.log(two.plue());  // 1
console.log(two.plue());  // 2