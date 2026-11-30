


3 . 

let data = ['jugal', 'sharma', 'anku', 'null'];

let values = ['null'];

let check = data.filter((e) => {
    let ma = values.includes(e);
    return ma;
});


if(check.length > 0){
        console.log(`Remove this value: ${check} and remove this vvalue`);
}else{
    console.log(check , 'start with ai ')
}



2. Options 

if (check.length > 0) {
    console.log(`Remove this value: ${check}`);

    data = data.filter(e => !values.includes(e));
}

console.log(data);

// let check = data.filter(e => !values.includes(e));

// console.log(check);

// console.log(check);




4 .  ::::::::::::::::::::::::::::::::::::::::::


let data = [];


data.push({role:'user',question:'hi i am use'})
data.push({role:'user',question:'hi i am karan'})


// console.log(data)

 const blockedWords = ["df", "delete", "dont"];
  


let values = ['null'];

let check = data.filter((e) => {
    let ma = blockedWords.includes(e.question);
    return ma;
});

if(check.length > 0){
    console.log(`dont add this type of search option in ai ${check}`)
}else{
    console.log(check)
}


2 .toExponential
const isBlocked = blockedWords.some(word =>
    userQuestion.toLowerCase().includes(word)
);

if (isBlocked) {
    console.log('Blocked: AI request not sent');
    return;
}

