const removeFromArray = function(arr, ...rest) {
    for (let item of rest){
        while (arr.includes(item))
            arr.splice(arr.indexOf(item), 1);
    }
    return arr;
};

// Do not edit below this line
module.exports = removeFromArray;
