type Message = {
  question: string;
};

const mess: Message[] = [];

mess.push({ question: "Who am I?" });
mess.push({ question: "What is Redis?" });
mess.push({ question: "What is Kafka?" });

console.log(mess);







type Message = {
  question: string;
};

const mess: Message[] = [];

mess.push({ question: "Who am I?" });
mess.push({ question: "What is Redis?" });
mess.push({ question: "What is Kafka?" });

console.log(mess);




::::::::::::::::::::::::::::::::::::::::::::::::]



const mess = [];

function addQuestion(question) {
  const exists = mess.some(e => e.question === question);

  if (!exists) {
    mess.push({ question });
  } else {
    console.log("Question already exists!");
  }
}

addQuestion("What is Redis?");
addQuestion("What is Kafka?");
addQuestion("What is Kafka?");

console.log(mess);




// const mess = [];

// mess.push({ question: "I am xxx sharma" });
// mess.push({ question: "Who am I?" });
// mess.push({ question: "What is Redis?" });
// mess.push({ question: "What is Kafka?" });
// mess.push({ question: "What is Kafka?" });




// const check=mess.reduce((sum,e)=>{

//   if(!sum.includes(e.question)){
//     sum.push(e.question)
//   }

//   return sum
// },[])

// console.log(check)





// console.log(Object.keys(mess).length);

// const messg=mess.map((e)=>{

//   return e.question
// })
