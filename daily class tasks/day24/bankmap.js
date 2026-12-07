// create a map() conataing account holder names and balances, find account with the highest balance 

const bankaccount = new Map()

bankaccount.set("Amar jiji",94800)
bankaccount.set("Krishna",187500)
bankaccount.set("Arya",63200)
bankaccount.set("Agney",51000)
bankaccount.set("Shiva",42000)

holder = null
balance = 0

for(let [i,j] of bankaccount){
    if(j > balance){
        balance = j
        holder = i
    }
}
console.log(`Higest balance account is ${holder} with balance of ${balance}`)