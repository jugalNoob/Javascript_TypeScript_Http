15. Decorators (Optional)

Note: Decorators are mainly used with frameworks like NestJS and require enabling them in your tsconfig.json.

Class Decorator

function Logger(target:Function){

    console.log(target.name);
}

@Logger
class User{

}

Method Decorator

function Log(
    target:any,
    propertyKey:string,
    descriptor:PropertyDescriptor
){

    console.log(propertyKey);
}

class User{

    @Log
    login(){

        console.log("Login");
    }
}