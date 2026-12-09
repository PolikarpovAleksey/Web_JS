function sumEvenNumbers(numbers) {
    let sum = 0;
    for (const num of numbers) {
        if (num % 2 === 0) {
            sum += num;
        }
    }
    return sum;
}

// Проверка
const numbers = [1, 2, 3, 4, 5, 12, 123, 4, 5, 13, 100];
console.log(sumEvenNumbers(numbers));