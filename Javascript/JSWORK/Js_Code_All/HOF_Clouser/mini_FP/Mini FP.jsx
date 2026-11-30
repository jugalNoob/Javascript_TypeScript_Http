I’ll keep it Ramda-inspired, small, and practical.

🧩 Mini FP Utility Library (fp.js)
1️⃣ Core utilities (foundation)
✅ compose
const compose = (...fns) => {
  if (!fns.every(fn => typeof fn === 'function')) {
    throw new TypeError('compose expects functions')
  }

  return fns.reduceRight(
    (prev, next) =>
      (...args) => next(prev(...args))
  )
}

✅ pipe
const pipe = (...fns) => {
  if (!fns.every(fn => typeof fn === 'function')) {
    throw new TypeError('pipe expects functions')
  }

  return fns.reduce(
    (prev, next) =>
      (...args) => next(prev(...args))
  )
}

2️⃣ Curry (Ramda-style) ⭐
const curry = (fn) => {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args)
    }
    return (...nextArgs) => curried(...args, ...nextArgs)
  }
}

Usage
const add = (a, b, c) => a + b + c
const curriedAdd = curry(add)

curriedAdd(1)(2)(3) // 6
curriedAdd(1, 2)(3) // 6

3️⃣ Partial application
const partial = (fn, ...fixedArgs) =>
  (...rest) => fn(...fixedArgs, ...rest)

4️⃣ Map / Filter / Reduce (data-last)
const map = curry((fn, arr) => arr.map(fn))
const filter = curry((fn, arr) => arr.filter(fn))
const reduce = curry((fn, init, arr) => arr.reduce(fn, init))

Usage (pipe-friendly)
pipe(
  map(x => x * 2),
  filter(x => x > 5)
)([1,2,3,4]) // [6,8]

5️⃣ Tap (debugging in pipelines) 🧪
const tap = curry((fn, value) => {
  fn(value)
  return value
})

pipe(
  map(x => x * 2),
  tap(console.log),
  filter(x => x > 5)
)([1,2,3,4])

6️⃣ Identity & constant helpers
const identity = x => x
const always = x => () => x

7️⃣ Prop / Pick helpers
const prop = curry((key, obj) => obj[key])

const pick = curry((keys, obj) =>
  keys.reduce((acc, k) => {
    if (k in obj) acc[k] = obj[k]
    return acc
  }, {})
)

8️⃣ Compose async (advanced)
const pipeAsync = (...fns) => (value) =>
  fns.reduce(
    (acc, fn) => Promise.resolve(acc).then(fn),
    value
  )

9️⃣ Export everything
module.exports = {
  compose,
  pipe,
  curry,
  partial,
  map,
  filter,
  reduce,
  tap,
  identity,
  always,
  prop,
  pick,
  pipeAsync
}

🚀 Real-world usage example
const {
  pipe, map, filter, prop, tap
} = require('./fp')

const users = [
  { id: 1, age: 22 },
  { id: 2, age: 30 },
  { id: 3, age: 17 }
]

const getAdultsIds = pipe(
  filter(u => u.age >= 18),
  map(prop('id')),
  tap(console.log)
)

getAdultsIds(users) // [1,2]

🎯 Interview power statement

“I built a mini FP library inspired by Ramda with curry, compose, pipe, data-last helpers, and async composition.”