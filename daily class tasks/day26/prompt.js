import prompt from "prompt-sync"

const p = prompt()
const name  = p("What is your name: ")
console.log("Name is: ",name)