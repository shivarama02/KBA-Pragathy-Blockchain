const product = new Map()

        product.set("Apple", {price : 320, quantity : 30})
        product.set("Banana", {price : 60, quantity : 50})
        product.set("Orange", {price : 120, quantity : 20})

        console.log("Product-Price-Quantity")
        for (const [name, details] of product){
            console.log(name, details.price, details.quantity)
        }
        
        product.set("Mango", {price : 180, quantity : 40})
        console.log("\nProduct-Price-Quantity")
        for (const [name, details] of product){
            console.log(name, details.price, details.quantity)
        }

        product.get("Apple").price = 350
        console.log("\n'Updated Apple price'")
        console.log("Apple", product.get("Apple").price, product.get("Apple").quantity)


        product.delete("Banana")
        console.log("\nProduct-Price-Quantity")
        for (const [name, details] of product){
            console.log(name, details.price, details.quantity)
        }