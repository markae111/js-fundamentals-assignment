let evenNum = 0;
let oddNum = 0;

for( number = 1; number <= 20; number++){
    if(number % 2 == 0){
        console.log(`${number} is even`)
        evenNum++

    } else {
        oddNum++
        console.log(`${number} is odd`)
    }
    
}
console.log(`there are ${evenNum} even numbers and ${oddNum} odd numbers.`)