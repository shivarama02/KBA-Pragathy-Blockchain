
import read from "readline"

const rl = read.createInterface({input: process.stdin,output: process.stdout})

const bookMap = new Map()

console.log("\n BOOK INVENTORY")

showMenu()

function showMenu() {

    console.log(`
    1. Add Book
    2. Remove Book
    3. Search Book
    4. Update Book
    5. View All Books
    6. Exit
    `)

    rl.question("Choose an option : ", (opt) => {

        switch(opt) {
            case '1':
               rl.question("Enter Book Title : ", (title) => {
                    rl.question("Enter Author : ", (author) => {
                        rl.question("Enter Genre : ", (genre) => {
                            rl.question("Enter Quantity : ", (quantity) => {
                                if(title.trim() !== '' && author.trim() !== '' && genre.trim() !== '' && quantity.trim() !== '') {
                                    const id = bookMap.size + 1
                                    const book = {
                                        title: title,
                                        author: author,
                                        genre: genre,
                                        quantity: quantity
                                    }
                                    bookMap.set(id, book)
                                    console.log(`Book added successfully!`)
                                }
                                else {
                                    console.log("Enter valid book details!")
                                }
                                showMenu()
                            })
                        })
                    })
                })
                break
            case '2':
                rl.question("Enter Book ID to remove : ", (id) => {
                    id = Number(id)
                    if(bookMap.has(id)) {
                        bookMap.delete(id)
                        console.log("Book removed successfully!")
                    }
                    else {
                        console.log("Book not found!")
                    }
                    showMenu()
                })
                break
            case '3':
                rl.question("Enter Book ID, Title, Author or Genre to search : ", (search) => {
                    let found = false
                    for(let [id, book] of bookMap) {
                        if(id === Number(search) ||
                           book.title === search ||
                           book.author === search ||
                           book.genre === search
                        ) {
                            console.log("\nBook Found")
                            console.log(`ID       : ${id}`)
                            console.log(`Title    : ${book.title}`)
                            console.log(`Author   : ${book.author}`)
                            console.log(`Genre    : ${book.genre}`)
                            console.log(`Quantity : ${book.quantity}`)

                            found = true
                        }
                    }
                    if(!found) {
                        console.log("Book not found!")
                    }
                    showMenu()
                })
                break
            case '4':
                rl.question("Enter Book ID to update : ", (id) => {
                    id = Number(id)

                    if(bookMap.has(id)) {

                        const book = bookMap.get(id)

                        rl.question("Enter new Title : ", (title) => {
                            rl.question("Enter new Author : ", (author) => {
                                rl.question("Enter new Genre : ", (genre) => {
                                    rl.question("Enter new quantity : ", (quantity) => {
                                        if(title.trim() !== '') {
                                            book.title = title
                                        }
                                        if(author.trim() !== '') {
                                            book.author = author
                                        }
                                        if(genre.trim() !== '') {
                                            book.genre = genre
                                        }
                                        if(quantity.trim() !== ''){
                                            book.quantity = quantity
                                        }
                                        bookMap.set(id, book)   
                                        console.log("Book updated successfully!")
                                        showMenu()
                                    })
                                })
                            })
                        })
                    }
                    else {
                        console.log("Book not found!")
                        showMenu()
                    }
                })
                break
            case '5':
                if(bookMap.size > 0) {
                    console.log("\n REPORT ")
                    for(let [id, book] of bookMap) {
                        console.log(`\nID       : ${id}`)
                        console.log(`Title    : ${book.title}`)
                        console.log(`Author   : ${book.author}`)
                        console.log(`Genre    : ${book.genre}`)
                        console.log(`Quantity : ${book.quantity}`)
                    }
                    console.log(`\nTotal Books : ${bookMap.size}`)
                }
                else {
                    console.log("Inventory is empty!")
                }
                showMenu()
                break
            case '6':
                console.log("Exiting...")
                rl.close()
                break
            default:
                console.log("Invalid option!")
                showMenu()
        }
    })
}
