4. Record

This one confuses many beginners.

Think of it like a dictionary.

Syntax

Record<KeyType, ValueType>

Example

type Ages = Record<string, number>;

Means

Key → string

Value → number

Now

const ages: Ages = {

    Jugal: 25,

    Rahul: 30,

    Aman: 40
}

Output

{

Jugal:25,

Rahul:30,

Aman:40
}

Every key must be a string.

Every value must be a number.

Wrong

const ages: Ages = {

    Jugal: "25"
}

❌ Error

Because value must be number.

Another Record Example
type Prices = Record<string, number>;

const products = {

Laptop:50000,

Mobile:20000,

TV:60000
}

Keys

Laptop

Mobile

TV

Values

50000

20000

60000
Another Example
type StudentMarks = Record<string, number>;

const marks = {

Ram:80,

Shyam:70,

Jugal:90
}