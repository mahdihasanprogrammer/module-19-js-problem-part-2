const mobiles = [
    {brand: 'samsung', price:24000, camera:'12mp', battery:'5000mh', color:'white'},
    {brand: 'walton',  price:12000, camera:'5mp', battery:'4000mh', color:'gold'},
    {brand: 'iphone',  price:150000, camera:'48mp', battery:'5400mh', color:'orange'},
    {brand: 'OPPO',    price:35000, camera:'32mp', battery:'5000mh', color:'white'},
    {brand: 'realme', price:20000, camera:'20mp', battery:'4500mh', color:'purple'},
    {brand: 'Xiomi', price:40000, camera:'12mp', battery:'5000mh', color:'whiteGold'}
]

const getMobiles = (mobiles)=>{
    let min = mobiles[0];
    for(const mobile of mobiles){
        if(mobile.price > min.price){
            min = mobile;
        }
    }
    return min;
}
const cheap = getMobiles(mobiles);
console.log(cheap)