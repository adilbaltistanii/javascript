console.log(1>2)

console.log("1">2)
console.log("02">2)

console.log(null>0)
console.log(null==0)
console.log(null<=0)

console.log(undefined>0)
console.log(undefined==0)
console.log(undefined<0)

console.log("2"==2)
console.log("2"=== 2)

//datatypes
//permitive: number, boolean, string, symbol, null, bigint, undefined

let bigNumber= 8132772318872318n

let numbee1= Symbol(123)
let number2=Symbol(123)

console.log(numbee1)

//non permitive : objects, functions, arrays

const array=["adil", "maroof", "uzi"]

//displaying array
console.log(array)

let object={
    name: "adil",
    age: 13
}

let myFunction= function(){
    console.log("Helloworld")
}

console.log(typeof myFunction)