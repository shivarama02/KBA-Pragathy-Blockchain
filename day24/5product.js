// create a map() containing 5 products and their prices, display product whose price is greater than 1000

const products = new Map()

products.set("mouse", 799)
products.set("keyboard", 3499)
products.set("usb hub", 1299)
products.set("notebook", 150)
products.set("monitor stand", 2150)

console.log("All products : ")
for(let [i,j] of products){
    console.log(i+" : "+j)
}

console.log("\nProducts priced greater than 1000 : ")
for(let [i,j] of products){
    if(j > 1000){
        console.log(i+" : "+j)
    }
}
