let data=[
      {name:'jugal', status:'active' , age:{user:45}} 
    , {name:'karan' , status:'inactive'}
    , {name:'anku' , status:'active'}
]

// first row class ----------------------->>>

.filter(e=>e.status=== 'active')

.map(e=>({names:e.name , status:e.status}))

console.log(data)



//second row class function ------------------->>>


let data=[
      {name:'jugal', status:'active' , age:{user:45}} 
    , {name:'karan' , status:'inactive'}
    , {name:'anku' , status:'active'}
]


.filter(e=>e.status=== 'inactive')

// .every(e=>e.status === 'active')

console.log(data)