const getMax = (num1, num2, num3)=>{
    if(num1 > num2 && num1 > num3){
        return 'salman is fast'
    }
    else if(num2> num1 && num2> num3){
        return 'habib first'
    }
    else{
        return 'tohfa first'
    }
}
const salman = 50;
const habib = 80;
const tohfa =75;

const win = getMax(salman, habib, tohfa);
console.log(win)
