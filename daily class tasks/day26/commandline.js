const args = process.argv.slice(2)
console.log(args)
// let sum = Number(args[0])+Number(args[1])
// console.log("Sum is ",sum)

let sum1 = 0
for (let i=0; i<(args.length); i++){
    sum1 += Number(args[i])
}
console.log("Sum is ",sum1)