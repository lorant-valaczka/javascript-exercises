const leapYears = function(year) {


if (year % 4 === 0) {
    if (year % 400 === 0) {
        return true
    }
    if (year % 100 !== 0) {
        return true
    }
    
}
    
return false
};

console.log(leapYears(2000))
console.log(leapYears(1900))
console.log(leapYears(1996))
// is a leap year: returns true
//leapYears(1985); // is not a leap year: returns false


// Do not edit below this line
module.exports = leapYears;
