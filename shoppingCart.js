const products = [
    {name:'shampho', price:300 , quantity:2},
    {name:'chiruni', price:100 , quantity:5},
    {name:'shirt', price:700 ,   quantity:3},
    {name:'pant', price:1200 ,   quantity:1},
    {name:'shoe', price:1500 ,   quantity:2},
]

function getSum(products){
    let sum = 0;
    for(const product of products){
        const totalProduct = product.price * product.quantity;
        sum = sum + totalProduct;
    }
    return sum;
}
const total = getSum(products);
console.log('total cost:' ,total);

