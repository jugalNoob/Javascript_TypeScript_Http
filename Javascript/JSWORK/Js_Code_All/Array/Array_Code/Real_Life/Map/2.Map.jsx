
//OverRide Map ing ---------------->>

// let data1=[{name:'jugal' , shop:'laptop'} 
//     ,{name:'karan' , shop:'mobile'}
//      , {name:'anku' , shop:'sextoy'}]

//     .map(el=>({names:el.name} , {shoping:el.shop}))
//     console.log(data1)


//      let data=[1 , 2 , 3 , 4 , 5]
//      .map(el =>({number:el}))

//      console.log(data)


// array object get maap ---------------------->>

//     let data1 = [
//   { name: 'jugal', shop: 'laptop' },
//   { name: 'karan', shop: 'mobile' },
//   { name: 'anku', shop: 'sextoy' }
// ].map(el => ({
//   names: el.name,
//   shoping: el.shop
// }))

// console.log(data1)




//--->>>api like 
    let data1 = [
  { name: 'jugal', shop: 'laptop' },
  { name: 'karan', shop: 'mobile' },
  { name: 'anku', shop: 'sextoy' }
].map(el => ({
  names: el.name,
 names: el.name[0]+el.name[1]
}))

console.log(data1)



let data1 = [
  { name: 'jugal', shop: 'laptop' },
  { name: 'karan', shop: 'mobile' },
  { name: 'anku', shop: 'sextoy' }
].map(el => ({
  fullName: el.name,
  shortName: el.name[0] + el.name[1]
}))

console.log(data1)