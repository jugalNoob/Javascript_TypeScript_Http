3️⃣ Distance Calculation

Used in maps and games.

Formula:

distance = √((x2-x1)² + (y2-y1)²)


Example:

function distance(x1,y1,x2,y2){

let result = Math.sqrt(
 (x2-x1)**2 + (y2-y1)**2
)

return result

}

console.log(distance(0,0,3,4))


Output

5