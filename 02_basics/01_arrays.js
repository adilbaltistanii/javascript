//arrays




const arr1=[1,2,3,4,5]

const arr2=new Array(6,7,8,9,0)

//converting array into string
const arr=arr1.join()

//methods functions
console.log(arr1.length)
console.log(arr1.includes(2))
console.log(arr1.indexOf(3))
console.log(arr)

//slice and splice

const newArr=arr1.slice(2, 5)
console.log(newArr)
console.log(arr1)

const newArr1=arr1.splice(2, 5)
console.log(newArr1)
console.log(arr1)