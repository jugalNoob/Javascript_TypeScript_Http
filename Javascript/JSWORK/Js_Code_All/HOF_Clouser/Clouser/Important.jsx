const outer = () => {
    let x = 0

    return {
        inc() {
            return ++x
        },
        dec() {
            return --x
        },
        value() {
            return x
        }
    }
}

const pul = outer()

console.log(pul.inc())   // 1
console.log(pul.inc())   // 2
console.log(pul.dec())   // 1
console.log(pul.dec())   // 0
console.log(pul.dec())   // -1
console.log(pul.value() , 'i am value')




const outer = () => {
    let x = 0

    return (type) => {
        if (type === 'inc') return ++x
        if (type === 'dec') return --x
        return x
    }
}

const pul = outer()

console.log(pul('inc')) // 1
console.log(pul('inc')) // 2
console.log(pul('dec')) // 1
console.log(pul('dec')) // 0
console.log(pul('dec')) // -1
