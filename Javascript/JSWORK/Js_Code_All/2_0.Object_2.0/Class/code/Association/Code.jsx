Yes — this is a good example of Association.

Association means two objects are]
 connected because one object uses or interacts
  with another object, but neither necessarily owns the other.

In your example:

class Bank {
  provideService() {
    console.log("Bank service provided");
  }
}


class Person {
  useBank(bank) {
    bank.provideService();
  }
}


const bank = new Bank();
const person = new Person();


person.useBank(bank);

Here, Person uses Bank only when needed.

Person  ----uses---->  Bank

The Person does not store the bank:

this.bank = bank;

and the Bank does not belong to the Person.

So this is Association.

A simple interview definition is:

Association is a relationship where 
two independent objects interact with 
each other without ownership.





class EMAIL{
    email='jugal@gmailcom'
    SENDEmail(){
        console.log(this.email)
    }
}

class MAIN{
  
    strat(link){
   link.SENDEmail()
    }
}

let link=new EMAIL()
let link1=new MAIN(link)
link1.strat(link)