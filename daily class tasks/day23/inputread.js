const prompt = require("prompt-sync")({sigint: true})

let students = []

        let name1 = prompt("Enter first student name : ")
        let name2 = prompt("Enter second student name : ")
        let name3 = prompt("Enter third student name : ")

        students.push(name1)
        students.push(name2)
        students.push(name3)

        console.log(students)

        const students1 = [
            {name : "Ram", mark: 85},
            {name : "Rahul", mark: 90},
            {name : "Anu", mark: 95},
        ]

        console.log(students1[0].name,students1[0].mark)
        console.log(students1[1].name,students1[1].mark)
        console.log(students1[2].name,students1[2].mark)

        console.log(students1)