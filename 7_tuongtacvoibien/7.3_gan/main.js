// let a = prompt();
// let b = 5;

// let tong = a + b;
// let mu = a ** b;

// console.log(typeof a);

// console.log(`a + b = ${tong}`); // str + num = str
// console.log(`a ** b = ${mu}`);
// /* Js cố chuyển str về num để thực hiện, 
// nếu không chuyển được sẽ trả về NaN (not a number) 
// Thực hiện được với các phép tính toán khác + */

// // Nếu để prompt null
// // TH1 cancel => object
// let rongCancel = prompt();
// tong = rongCancel + b;
// mu = rongCancel ** b;
// console.log(tong); // trả về b, typeof num cho tổng do được ép mặc định là 0 + b
// console.log(mu); // tương tự là 0^b
// console.log(typeof tong, "&", typeof mu);

// // TH2 ok => str
// let rongOk = prompt();
// tong = rongOk + b;
// mu = rongOk ** b;
// console.log(tong); // trả về typeof str cho tổng và được hiểu là null + b = b
// console.log(mu); // do là str nên được ép về num để tương tác với b => = 0
// console.log(typeof tong, "&", typeof mu);

// Gán
// Nguyên
let c = parseInt(prompt("Nhập c"));
console.log(typeof c, "&", c);

// Thực
let d = parseFloat(prompt("Nhập d"));
console.log(typeof d, "&", d);

// Cả 2
let e = Number(prompt("Nhập e"));
console.log(typeof e, "&", e);

console.log(c + d, "|", c + e, "|", d + e);