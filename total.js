const products = [
    {name:'shampho', price:300},
    {name:'chiruni', price:100},
    {name:'shirt', price:700},
    {name:'pant', price:1200},
    {name:'shoe', price:1500},
]

function getSum(products){
    let sum = 0;
    for(const product of products){
        sum+= product.price;
    }
    return sum;
}
const total = getSum(products);
console.log('total cost:' ,total);

