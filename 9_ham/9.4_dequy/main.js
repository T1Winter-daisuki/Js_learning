console.log(giaiThua(5));
function giaiThua(a) {
    if (a > -1) {
        if (a === 0 || a === 1) return 1;
        return a*giaiThua(a-1);
    }
}

let fibo = (f) => {
    if (f <= 2) return 1; 
    return fibo(f-1) + fibo(f-2);
}
console.log(fibo(18));