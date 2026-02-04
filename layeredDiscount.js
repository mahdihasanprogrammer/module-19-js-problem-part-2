
/**
 * first 100 -->100 ;
 * second 100 --> 70;
 * above price -->55;
 *  note: ekhane discount price count hobe 100 er upore hole;
 */

function layardDiscount(quantity){
    const first100Price =100;
    const second100Price = 70;
    const above200Price =55;

    if(quantity <= 100){
        return quantity * first100Price;
    }
    else if(quantity <=200){
        const first100Total = 100 * first100Price;
        const remainingQuantity = quantity - 100;
        const remainingTotal =remainingQuantity * second100Price;
        return first100Total+ remainingTotal;
    }
    else{
        const first100Total = 100 * first100Price;
        const  second100Total = 100*second100Price;
        const remainingQuantity = quantity - 200;
        const remainingTotal = remainingQuantity * above200Price;
        const total =first100Total +second100Total+ remainingTotal;
        return total;
        
    }
}

const quantity = layardDiscount(220);
// console.log(quantity)


function ticketPrice(quantity){
    if(quantity <= 50){
        return quantity * 120;
    }
    else if(quantity <= 100){
        const first50Price = 50 *120;
        const remainingQuantity = (quantity -50)*90;
        const total = first50Price + remainingQuantity;
        return total;
    }
    else{
        if(quantity >100){
            const total = (50*120) +(50*90)+ (quantity -100)*80;
            return total;
        }
    }
}

const ticket = ticketPrice(150);
console.log(ticket)