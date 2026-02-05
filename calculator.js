function add(num1, num2){
    return num1+ num2;
}

function subtract(num1,num2){
    return num1 -num2;
}
function multi(num1, num2){
    return num1*num2;
}

function divided(num1, num2){
    return num1/ num2
}


function calculator(a, b, operation){
    if(operation === 'add'){
        const result = add(a, b);
        return result;
    }
    else if(operation === 'subtract'){
        const result = subtract(a,b);
        return result;
    }
    else if(operation === 'multi'){
        return multi(a,b)
    }
    else if(operation === 'divided'){
        return divided(a,b)
    }
    else{
        return "plz only passed the 'add', 'subtract', 'multi', 'divided'" ;
    }
}

const result = calculator(7,4,);
console.log(result)
