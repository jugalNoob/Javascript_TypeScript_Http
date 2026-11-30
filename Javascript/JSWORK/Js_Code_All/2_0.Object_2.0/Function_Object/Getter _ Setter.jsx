Real Getter

A getter uses the get keyword:

let data = {
  name: 'jugal',
  last: 'sins',

  get fullname() {
    return `${this.name} ${this.last}`
  }
}

console.log(data.fullname);

Output:

jugal sins

Notice:

data.fullname

No () needed.

JavaScript automatically calls the getter.

2. Setter Example

Your code:

let obj = {

    set username(value){
        this.name = value
    }
}

obj.username = 'jonny sins'

console.log(obj.name)

Output:

jonny sins
What happens?

When JavaScript sees:

obj.username = 'jonny sins'

it automatically runs:

set username(value){
    this.name = value
}

So:

value = 'jonny sins'

and then:

this.name = 'jonny sins'

Object becomes:

{
  name: 'jonny sins'
}

Therefore:

console.log(obj.name)

prints:

jonny sins
Why use a Setter?

Without setter:

obj.name = 'jonny sins'

Data is assigned directly.

With setter:

obj.username = 'jonny sins'

You can validate or modify data before storing it.

Example:

let user = {

  set username(value) {

    if(value.length < 3){
      console.log('Name too short')
      return
    }

    this.name = value
  }
}

user.username = 'ab'

Output:

Name too short

Setter allows control over assignments.

let user = {
  first: "Jonny",
  last: "Sins",

  get test() {
    return this.first + " users " + this.last;
  },

  set test1(value) {
    [this.first, this.last] = value.split(" ");
  }
};

console.log(user.test)

// Call the setter
user.test1 = "Jugal Sharma";

console.log(user.test);