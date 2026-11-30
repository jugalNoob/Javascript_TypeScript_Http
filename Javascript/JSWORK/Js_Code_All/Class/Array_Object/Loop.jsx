let data = [
    { name: 'jugal', status: 'active', age: { user: 45 } },
    { name: 'karan', status: 'inactive' },
    { name: 'anku', status: 'active' }
];





for (let ar of data) {
    console.log(ar.name);
}


for (let ar of data) {
    console.log(ar);
}


for (let index in data) {
    console.log(index);
    console.log(data[index]);
}


for (let key in data[0]) {
    console.log(key, data[0][key]);
}



let data = [
    { name: 'jugal', status: 'active', age: { user: 45 } },
    { name: 'karan', status: 'inactive' },
    { name: 'anku', status: 'active' }
];


for (let io in Object.keys(data[0])) {
    console.log(io);
}