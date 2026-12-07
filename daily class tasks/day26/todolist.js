import read from "readline"

const rl = read.createInterface({input:process.stdin,output:process.stdout})

console.log("\n To do list ")
const taskMap = new Map()

showMenu()

function showMenu(){

    console.log(
        `1. Add task
        2. View task
        3. Update task
        4. Delete task
        5. Exit`
    )

    rl.question("Choose an option : ", (opt) => {
        switch(opt){
            case '1':
                rl.question("Enter your task : ", (task) => {
                    if(task.trim() !== ''){
                        const taskId = taskMap.size + 1
                        taskMap.set(taskId, task)
                        console.log(`Task added : ${taskId} ${task}`)
                    }
                    else{
                        console.log("Add a valid task!")
                    }
                    showMenu()
                })
                break
            case '2':
                if(taskMap.size > 0){
                    console.log("\nTasks")
                    for(let [i,j] of taskMap){
                        console.log(`${i} ${j}`)
                    }
                }
                else{
                    console.log("Empty task!")
                }
                showMenu()
                break
            case '3':
                rl.question("Enter task ID to update : ", (id) => {
                    id = Number(id)

                    if(taskMap.has(id)) {
                        rl.question("Enter new task : ", (newTask) => {
                            if(newTask.trim() !== '') {
                                taskMap.set(id, newTask)
                                console.log("Task updated successfully!")
                            }
                            else {
                                console.log("Enter a valid task!")
                            }
                             showMenu()
                        })
                    }
                    else {
                        console.log("Task ID not found!")
                    }
                     showMenu()
                })
                //showMenu()
                break
            case '4':
                rl.question("Enter task ID to delete : ", (id) => {

                    id = Number(id)

                    if(taskMap.has(id)) {
                        taskMap.delete(id)
                        console.log("Task deleted successfully!")
                    }
                    else {
                        console.log("Task ID not found!")
                    }
                    showMenu()
                })
                break
            case '5':
                console.log("Exting..")
                rl.close()
                break
            default :
                console.log("Invalid option!")
                showMenu()
        }
    })
}

