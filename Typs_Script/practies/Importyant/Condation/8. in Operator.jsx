8. in Operator


type User = {
    name: string;
};

type Admin = {
    role: string;
};

function check(person: User | Admin) {
    if ("name" in person) {
        console.log(person.name);
    } else {
        console.log(person.role);
    }
}

check({ name: "Jugal" });
check({ role: "Admin" });