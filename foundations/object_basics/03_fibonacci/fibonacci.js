const fibonacci = function(a) {
    if (a <= 0 || Number.isNaN(a) || typeof a != "number") return "OOPS";
    if (a == 1) return 1;
    else if (a == 2) return 1;
    else {
        return fibonacci(a-2) + fibonacci (a-1);
    }
};

// Do not edit below this line
module.exports = fibonacci;
