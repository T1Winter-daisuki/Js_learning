// function decalration
/*
function tenHam(parameters) {
    // thân hàm
    // return sth;
}
*/

function tenHam(tham_so_neu_co) {
    console.log(`Hello ${tham_so_neu_co}`);
}
let toi = "ti";
tenHam(toi);
tenHam("ti");

// function expression
/*
let tenBien = function(parameters){
    // thân hàm
    // return sth;
}
*/
let tong = function(a, b) {
    return a+b;
}
let sum = tong(2, 3);
console.log(sum)

// arrow function
/*
let tenBien = (parameters) => {
    thân hàm
    return sth;
}
nếu hàm đơn giản còn có thể bỏ {} và return đi.
*/
let arrow = (a, b) => a*b;
let multi = arrow(2, 3);
console.log(multi);