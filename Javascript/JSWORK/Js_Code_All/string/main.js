let data='jugal sharma lion'
let re=data.split(' ')
let cn=re[Math.floor(re.length/2)]
console.log(cn)


let op=cn.split('').reverse().join('')
console.log(op)