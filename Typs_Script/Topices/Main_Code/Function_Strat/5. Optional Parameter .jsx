5. Optional Parameter (?)
function greet(name: string, city?: string) {
    console.log(name, city);
}

greet("Jugal");
greet("Jugal", "Jammu");

Output

Jugal undefined
Jugal Jammu