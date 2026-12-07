import read from "readline"

const rl = read.createInterface({input:process.stdin,output:process.stdout})

rl.question("Enter the name : ",(name) => {
    console.log("Name is : ",name)

    rl.question("Enter first number : ",(number1) => {
        console.log("The first number is : ", number1)

        rl.question("Enter second number : ",(number2) => {
            console.log("The second number is : ",number2)

            const sum = Number(number1)+Number(number2)
            console.log("Sum is : ",sum)
            
            rl.close()
        })
    })
})