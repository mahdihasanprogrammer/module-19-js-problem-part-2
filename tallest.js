function getMin(numbers){
    let min = numbers[0];
    for(const number of numbers){
        if(number < min){
            min = number;
        }
    }
    return min;
}
const height = [50,78,41,99,45,61];
// console.log(getMin(height));

