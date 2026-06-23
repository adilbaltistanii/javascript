const date=new Date()

// console.log(date.getTime())

// console.log(date.toLocaleString())
// console.log(date.toLocaleDateString())

// const date1=new Date(2025, 0, 23, 4, 18)

// console.log(date1.toLocaleString())

// console.log(date1.getMonth()+1)

const time=new Date()

const time1=Date.now()

console.log(time.toLocaleString('default',{
    weekday: "short"
}))

console.log(time.getDay())



console.log(time.getDate())


console.log(Math.floor(time.getTime()/1000))