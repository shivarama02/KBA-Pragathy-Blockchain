// create a bank account object with account holder name and balance, add tthe following methods
// 1. deposite
// 2. withdraw
// 3. current balance

const bankaccount = {
    name : "Amar jiji",
    balance : 20000,

    deposit(amount){
        if(amount <= 0){
            console.log("The amount must be greater than 0.")
        }
        else{
            this.balance = this.balance + amount
            console.log(`Amount ${amount} deposited successfully!`)
        }
    },
    withdraw(amount){
        if(amount <= 0){
            console.log("The amount must be greater than 0.")
        }
        else if(amount > this.balance){
            console.log("Insufficient balance")
        }
        else{
            this.balance = this.balance - amount
            console.log(`Amount ${amount} withdrawed successfully!`)
        }
    },
    getdetails(){
        console.log("Bank holder name : ",this.name)
        console.log("Bank holder balance : ",this.balance)
    }
}
bankaccount.deposit(1000)
bankaccount.getdetails()
bankaccount.withdraw(5000)
bankaccount.getdetails()

