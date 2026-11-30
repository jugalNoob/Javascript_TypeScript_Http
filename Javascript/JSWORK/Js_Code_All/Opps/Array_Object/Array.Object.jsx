Loop Through Array of Objects
for...of
for (let user of obj) {
    console.log(user);
}

Output:

{name:'xxnx', age:45}
{name:'kankia', age:{girls:69}}
{name:'anku', age:23}


Access specific fields


for (let user of obj) {
    console.log(user.name);
}

Output:

xxnx
kankia
anku