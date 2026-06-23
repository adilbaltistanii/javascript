


const arr1=["adil", "maroof", "batman", "BURGER"]

const arr2=["fruit", "mangoshake", "kangroo"]


//concat method
const ARR1=arr1.concat(arr2)

console.log(ARR1)

//scatter method
const ARR2=[...arr1,...arr2]
console.log(ARR2)

console.log(Array.isArray(arr1))
console.log(Array.from(12345))  //only for string

console.log(Array.from({
    name: "adil"
}))  //interesting

//use of "of"
const value1=12
const value2=13
const value3=15

const arrr= Array.of(value1, value2, value3)
console.log(arrr)


//flat usage

const depthArray=[1,3,"adil", [2,3], 5,[3, [2,3],9],9,0]

const flatArray=depthArray.flat(Infinity)

console.log(flatArray)