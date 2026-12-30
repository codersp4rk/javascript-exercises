const sumAll = function(lowerBound, upperBound) {
    if (typeof lowerBound !== "number" || typeof upperBound !== "number"
        || lowerBound < 0 || upperBound < 0 || !Number.isInteger(lowerBound)
        || !Number.isInteger(upperBound)
    )
        return "ERROR";
    else {
        let sum = 0;
        smallerNum = lowerBound > upperBound ? upperBound : lowerBound;
        biggerNum = lowerBound > upperBound ? lowerBound : upperBound;
        for (let i = smallerNum; i <= biggerNum; i++){
            sum += i;
        }
        return sum;
    }
};

// Do not edit below this line
module.exports = sumAll;
