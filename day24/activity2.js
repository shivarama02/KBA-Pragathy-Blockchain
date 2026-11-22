// create 5 students objects with marks and print student details above 80 mark

let Students = [
    {name: "Amar jiji",mark: 98},
    {name: "Agney",mark: 76},
    {name: "Krishna",mark: 97},
    {name: "Arya",mark: 96},
    {name: "Shivarama",mark: 76}

]
console.log("\nStudents with marks")
for(let i of Students){
    console.log("\nName : "+i.name)
    console.log("Mark : "+i.mark)
}
console.log("\nStudents who scored above 80 :")
for(let i of Students){
    if(i.mark > 80){
        console.log("\nName : "+i.name)
        console.log("Mark : "+i.mark)
    }
}