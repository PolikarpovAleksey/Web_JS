export const solutionFn = (obj) => {
    const typeCounts = {};

    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            const type = typeof obj[key];
            typeCounts[type] = (typeCounts[type] || 0) + 1;
        }
    }

    return typeCounts;
};
// Проверка
const initialObject = {
    a: 'строка',
    b: 52,
    c: { inner: 'объект' },
    d: [],
    e: 1703,
    f: true
};

console.log(solutionFn(initialObject));
