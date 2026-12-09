export const getMinimalCVS = (initialArray) => {    
    const versions = [initialArray.slice()]; 
    return {       
        head: () => versions[versions.length - 1].slice(),        
        history: () => versions.map(version => version.slice()),       
        push: (element) => {
            const newVersion = versions[versions.length - 1].slice();
            newVersion.push(element);
            versions.push(newVersion);
        },              
        pop: () => {
            if (versions[versions.length - 1].length === 0) {
                throw new Error("Невозможно извлечь из пустого массива");
            }
            const newVersion = versions[versions.length - 1].slice();
            const popped = newVersion.pop();
            versions.push(newVersion);
            return popped;
        }
    };
};


const cvs = getMinimalCVS(['a', 'b', 'c']);

console.log(cvs.head());    
console.log(cvs.pop());     

cvs.push('d');
cvs.push('e');

console.log(cvs.head());    
console.log(cvs.history());
