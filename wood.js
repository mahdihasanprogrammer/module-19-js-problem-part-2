/**
 * shirt price --> 300;
 * pant price --> 300;
 * shoe price --> 900;
 */

const clothQuantity = (shirtQuantity, pantQuantity, shoeQuantity)=>{

    const shirt = 500;
    const pant =300;
    const shoe = 900;

    const totalShirtPrice = shirt*shirtQuantity;
    const totalPantPrice =pant * pantQuantity;
    const totalShoePrice = shoe * shoeQuantity;
     
    const total = totalShirtPrice+totalPantPrice+totalShoePrice;
    return total;
}

const cloths = clothQuantity(3,4,2);
console.log(cloths)