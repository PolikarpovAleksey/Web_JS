export const filter = (array, filterFn, inplace = false) => {
    if (inplace) {       
        for (let i = array.length - 1; i >= 0; i--) {
            if (!filterFn(array[i], i, array)) {
                array.splice(i, 1);
            }
        }
        return array;
    } else {      
        const newArray = [];
        for (let i = 0; i < array.length; i++) {
            if (filterFn(array[i], i, array)) {
                newArray.push(array[i]);
            }
        }
        return newArray;
    }
};
// Проверка
const words = ['курица', 'лук', 'сухарик', 'гречка', 'суп', 'картофель', 'салат', 'рис', 'сыр', 'морковь', 'кукуруза'];

// с созданием нового массива 
const filteredWords = filter(words, word => word.length > 6);
console.log(filteredWords); 

/**
 * с модификацией исходного массива
 * filter(words, word => word.length > 7, true);
 *console.log(words); 
 */
