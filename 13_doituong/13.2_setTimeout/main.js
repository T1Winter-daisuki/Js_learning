// setTimeout(function, ms, param1, param2,...)
// thời gian chờ (ms) trước khi thực hiện hàm (function) cùng các param1, 2... nếu có
// let tong = (a, b) => {
//     let sum = a + b;
//     alert(sum);
// }
// setTimeout(tong, 2000, 2, 3);

function hello() {
    console.log("chào");
}
// setTimeout(hello, 5000);

// let onlai = function(a=5) {
//     a=6;
//     console.log(a%2===0);
// }
// setTimeout(onlai, 10000);

// có thể viết luôn hàm trong setTimeout
// setTimeout((a,b) => {
//     alert(a+b);
// }, 2000, 3, 4);

// setTimeout(function () {
//     console.log("expression");
// }, 3000);

// setTimeout(function decla(a) {
//     console.log(a);
// }, 5000, "declaration");

// Hủy thực hiện
let timeOut = setTimeout(hello(), 5000);
clearTimeout(timeOut); // hủy delay