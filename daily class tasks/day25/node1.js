import {add,substract} from "./calculation.js";
import math from "./calculation.js"
import * as cal from "./calculation.js"

console.log(`Sum of 2 and 3 : ${add(2,3)}\nDifference of 5 and 2 : ${substract(5,2)}`);

console.log(`Sum of 2 and 3 : ${cal.add(2,3)}\nDifference of 5 and 2 : ${cal.substract(5,2)}`);

console.log(`Sum of 2 and 3 : ${math.add(2,3)}\nDifference of 5 and 2 : ${math.substract(5,2)}`);