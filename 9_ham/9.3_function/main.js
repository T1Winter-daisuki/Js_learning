// function decalration
/*
function tenHam(parameters) {
    // thân hàm
    // return sth;
}
*/
// function tenHam(tham_so_neu_co) {
//     console.log(`Hello ${tham_so_neu_co}`);
// }
// let toi = "ti";
// tenHam(toi);
// tenHam("ti");
//__________________________________

// function expression
/*
let tenBien = function(parameters){
    // thân hàm
    // return sth;
}
*/
// let tong = function(a, b) {
//     return a+b;
// }
// let sum = tong(2, 3);
// console.log(sum)
//__________________________________

// arrow function
/*
let tenBien = (parameters) => {
    thân hàm
    return sth;
}
nếu hàm đơn giản còn có thể bỏ {} và return đi.
*/
// let arrow = (a, b) => a*b;
// let multi = arrow(2, 3);
// console.log(multi);
//__________________________________

// hàm trong hàm
// let cong = (a, b) => a+b;
// function tich(a, b) {return a*b;}
// let calling = function(a, b, c) {
//     let sum = cong(a, b);
//     let mul = tich(sum, c);
//     return tich(sum, mul);
// }
// console.log(calling(1, 2, 3));

// 22
// let gt4 = (a) => {
//     let res = 1;
//     if (a === 0 || a === 1) return res;
//     for (let i = 2; i <= a; ++i) res *= i;
//     return res;
// }
// let gtW = (a) => {
//     let res = 1;
//     if (a === 0 || a === 1) return res;
//     let i = 2;
//     while(i <= a) {
//         res *= i;
//         ++i;
//     }
//     return res;
// }
// console.log(gt4(20));
// console.log(gtW(20));

// 23
let ptb2 = (a, b, c) => {
    if (a === 0) {
        if (b === 0) {
            if (c === 0) return "Vô số n0";
            return "Vô n0";
        }
        return -c/b;
    }
    if (b === 0) {
        if (-c/a > 0) return `+- ${Math.sqrt(-c/a)}`;
    }
    const d = b**2 - 4*a*c;
    if (d < 0) return "Vô n0";
    if (d === 0) return `n0 kép ${-b/(2*a)}`;
    if (d > 0) return `x1 = ${(-b + Math.sqrt(d))/(2*a)} x2 = ${(-b - Math.sqrt(d))/(2*a)}`;
}
console.log(ptb2(1, 2, 1));