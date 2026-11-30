
const obj = [
    { producer: 'sumsang', total: 1 },
    { producer: 'iphone', total: 1 }
];

const  ma=obj.map((e)=>{


    return {
        ...obj,
        total:e.total+1
    }
})

console.log(ma)


3 . Find And Chnage Producer :::::::::::::::::::

const obj = [
    { producer: 'sumsang', total: 1 },
    { producer: 'iphone', total: 1 }
];

const updated = obj.map(e => {
    if (e.producer === 'iphone') {
        return {
            ...e,
        producer: 'nokia'
        };
    }

    return e;
});

console.log(updated);



// / Remove Item :::::::::::::::::

const obj = [
    { producer: 'sumsang', total: 1 },
    { producer: 'iphone', total: 1 }
];

const  ma=obj.map((e)=>{


    return {
        ...obj,
        total:e.total-1
    }
})

console.log(ma)







let data = [
  { id: 1, name: 'iphone', count: 1 },
  { id: 2, name: 'phone', count: 1 }
];

const test = () => {
  const exist = data.find(item => item.id === 1);

  if (exist) {
    exist.count += 1;
  }

  return data;
};

console.log(test());


