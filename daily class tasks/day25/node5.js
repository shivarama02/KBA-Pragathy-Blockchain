import { isEven,isOdd } from "./number.js";

let n = 3

if(isEven(n)){
    console.log(`${n} is Even number`)
}
else if(isOdd(n)){
    console.log(`${n} is Odd number`)
}
else{
    console.log("Invalid number!")
}