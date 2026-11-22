// create a rectangle object with length and width, add methods to calculate area and perimeter

const rectangle = {
    length : 10,
    width : 5,

    getarea(){
        return this.length*this.width
    },
    getperimeter(){
        return 2*(this.length+this.width)
    }
}
console.log("Area of rectangle : ",rectangle.getarea())
console.log("Perimeter of rectangle : ",rectangle.getperimeter())

