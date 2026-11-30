10. Generic Constraints


function getId<T extends {id:number}>(obj:T){

    return obj.id;
}

Works

getId({

id:1,

name:"Jugal"
});

Doesn't work

getId({

name:"Ram"
});

❌ Error