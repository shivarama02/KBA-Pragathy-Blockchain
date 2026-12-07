function square(n){
    return (n*n)
}
function cube(n){
    return (n*n*n)
}
function factorial(n){
    let fact = 1

    for(let i =1; i<=n; i++){
        fact = fact*i
    }
}
export {square,cube,factorial}