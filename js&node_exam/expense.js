import read from 'readline'

const rl = read.createInterface({input:process.stdin, output:process.stdout})

const expense = new Map()


function menu(){
    console.log(`
        1.Add Expense
        2.View Expense
        3.Update Expense
        4.Delete Expense
        5.Total Expense
        6.exit`)

        rl.question("Enter your choice: ", (opt) => {
            switch(opt){
                case '1':
                    rl.question("Enter Description : ", (description) => {
                        rl.question("Enter amount : ",(amount) => {
                            amount = Number(amount)

                            if (description.trim() !== '' && Number.isFinite(amount) && amount >= 0){
                                const id = expense.size + 1
                                const exp = {
                                    description : description,
                                    amount : amount
                                }
                                expense.set(id,exp)
                                console.log("Expense Added Successfully!")
                            }
                            else{
                                console.log("Please enter valid details!")
                            }
                            menu()
                        })
                    })
                    break;
                case '2':
                    if(expense.size>0){
                        console.log("EXPENSES")
                        for(let [id, exp] of expense){
                            console.log(`\nID        : ${id}`)
                            console.log(`Description : ${exp.description}`)
                            console.log(`Amount      : ${exp.amount}`)
                        }
                    }
                    else{
                        console.log("Empty!")
                    }
                    menu()
                    break;
                case '3':
                    rl.question("Enter expense id : ",(id) => {
                        id = Number(id)

                        if(expense.has(id)){
                            const exp = expense.get(id)

                            rl.question("Enter new Description : ",(description) => {
                                rl.question("Enter new amount : ", (amount) => {
                                    amount = Number(amount)
                                    if(description.trim() !== ''){
                                        exp.description = description
                                    }
                                    if(Number.isFinite(amount) && amount >= 0){
                                        exp.amount = amount
                                    }
                                    expense.set(id, exp)
                                    console.log("Expense Updated Successfully!")
                                    menu()
                                })
                            })
                        }
                        else{
                            console.log("Expense cannot found!")
                            menu()
                        }
                    })
                    break
                case '4':
                    rl.question("Enter Expense ID to : ", (id) => {
                    id = Number(id)
                    if(expense.has(id)) {
                        expense.delete(id)
                        console.log("Expense Deleted successfully!")
                    }
                    else {
                        console.log("Expense cannot found!")
                    }
                    menu()
                })
                break
                case '5':
                    let total = 0

                    for(let exp of expense.values()){
                        total = total + exp.amount
                    }
                    console.log(`Total amount : ${total}`)
                    menu()
                    break
                case '6':
                    rl.close()
                    break
                default:
                    console.log("Invalid Choice!")
                    menu()
            }
        })
}

menu()