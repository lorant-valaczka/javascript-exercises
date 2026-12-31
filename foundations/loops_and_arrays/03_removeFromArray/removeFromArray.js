const removeFromArray = function(array, ...toRemove) {
    
    const selectRest = array.filter((value) => !toRemove.includes(value));
   
    return selectRest;
};

console.log(removeFromArray([1, 2, 3, 4], 3, 4));

// Do not edit below this line
module.exports = removeFromArray;
