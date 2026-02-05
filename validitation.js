

function numbers(num1, num2){
    if(typeof num1 !== 'number' || typeof num2!== 'number'){
       return ('please valid number')
    }
   return num1 * num2;
}

// console.log(numbers(4,'3'));


function str(str1, str2){
    if(typeof str1 === 'string' && typeof str2 === 'string'){
        return str1 + ' '+ str2;
    }
    else{
        return 'valid string'
    }
}

// console.log(str('Mahdi', 'Hasan'))


function getArray(numbers){
    if(Array.isArray(numbers)=== false){
        return 'please provide a array'
    }
   const second = numbers[2];
   return second;
}
console.log(getArray(20));