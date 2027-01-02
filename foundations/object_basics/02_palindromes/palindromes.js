const palindromes = function (str) {
    str = str.replace(/[^a-zA-Z0-9]/g,'').toLowerCase();
    if (str.length <=1 ) return true;
    if (str[0]!==str.at(-1)) return false;
    return palindromes(str.slice(1,str.length-1));
};

// Do not edit below this line
module.exports = palindromes;
