const sumAll = function(from, to) {

    if (from < 0 || from % 1 !== 0 || typeof from !== "number"
        || to < 0 || to % 1 !== 0 || typeof to !== "number") {
            return "ERROR";
    }

else {

    let array = []; 
    let lower = 0;
    let larger = 0;

    if (from > to) {
        lower = to;
        larger = from;
    }
    else {
        lower = from;
        larger = to;
    }

    for (lower; lower <= larger; lower++) {
        array.push(lower);
    }
    
    const total = array.reduce((sum, value) => sum + value, 0);

    return total;
    }
};

console.log(sumAll(1,4));



//sumAll(1, 4) // returns the sum of 1 + 2 + 3 + 4 which is 10

// Do not edit below this line
module.exports = sumAll;
