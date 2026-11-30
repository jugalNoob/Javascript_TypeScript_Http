let data=[10 , 20 , 30 , 40 , 50]

console.log(data[0])
console.log(data[data.length-1])
console.log(data[Math.floor(data.length/2)])

let data=[10 , 20 , 30 , 40]
console.log(data[0])
console.log(data[Math.floor(data.length/2)])
console.log(data.at(-1))
console.log(data[data.length-1])


:::::::::::::::::: String.jsx::::::::::::::::::

let data='string jugal sharma'
//Convert string to array
let ui=data.split(' ')


ui[3]='mankia'
console.log(ui)
// find center vaule
let ji=ui[Math.floor(ui.length/2)]
console.log(ji)
console.log(ui[ui.length-1])
console.log(ui[0])
console.log()