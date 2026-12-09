export const sum = (leftOperand, rightOperand) => {
    const isLeftNumber = typeof leftOperand === 'number' && !isNaN(leftOperand);
    const isRightNumber = typeof rightOperand === 'number' && !isNaN(rightOperand);

    if (!isLeftNumber && !isRightNumber) {
        throw new Error('Operands are not numbers');
    }
    if (!isLeftNumber) {
        throw new Error('The left operand is not number');
    }
    if (!isRightNumber) {
        throw new Error('The right operand is not number');
    }

    return leftOperand + rightOperand;
};
// Проверка
console.log(sum(50, 2)); 
console.log(sum(-322, 2025)); 

try {
    sum('2', 3); 
} catch (e) {
    console.error(e.message);
}

try {
    sum(2, '3'); 
} catch (e) {
    console.error(e.message);
}

try {
    sum('a', 'b'); 
} catch (e) {
    console.error(e.message);
}
