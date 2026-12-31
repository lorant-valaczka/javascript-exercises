const reverseString = function(string) {

    let reverse = "";
    for (let i = 0; i < string.length; i++) {
        reverse += string.charAt(string.length - i - 1);
    }
    return reverse;
};

console.log(reverseString("Hello Simon!"));


// Do not edit below this line
module.exports = reverseString;
