const salman = 60;
const hossain = 87;

if(salman > hossain){
    console.log('salman eat strawberry');
}
else{
    console.log('hossain eat strawberry');
}

function getMax(num1, num2){
    if(num1  > num2){
      return(num1)
    }
    else{
      return(num2)
    }
}
const max1 = getMax(20,54);
const max2 = getMax(84,37);
const ultimate = getMax(max1, max2)
console.log(ultimate)