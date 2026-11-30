11. hasOwnProperty()
user.hasOwnProperty("name");

Output:

true

Asked in prototype questions.

12. Optional Chaining
user?.address?.city

Prevents:

Cannot read property of undefined

Very common ES2020 interview topic.

13. Nullish Coalescing
let age = user.age ?? 18;

Difference from:

||

Frequently asked.

14. Object.freeze()
Object.freeze(user);

Cannot:

Add
Delete
Update
15. Object.seal()
Object.seal(user);

Can:

Update

Cannot:

Add
Delete
16. Shallow Copy vs Deep Copy
Shallow
let copy = {...user};
Deep
let copy = structuredClone(user);

Interview favorite.

17. this Keyword
let user = {
    name:"jugal",

    show() {
        console.log(this.name);
    }
};

Very important.

18. call()
show.call(user);
19. apply()
show.apply(user);
20. bind()
let fn = show.bind(user);

Difference between all three is asked often.