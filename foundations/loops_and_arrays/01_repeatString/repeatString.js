const repeatString = function(word,repeatTimes) {
    let string = "";
    
    if (repeatTimes < 0) {
        return "ERROR"
    }
        
    for (let repeat = 0; repeat < repeatTimes; repeat++) {
        string += word;  
    }
    return string
}

console.log(repeatString("hy ",5))

// Do not edit below this line
module.exports = repeatString;
