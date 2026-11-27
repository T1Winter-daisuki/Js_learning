// 4
// let r = prompt("Nhập r đường tròn");
// let PI = Math.PI;
// console.log(2*r*PI, PI*r**2);

// 5
// let a = Number(prompt("Nhập chiều dài"));
// let b = Number(prompt("Nhập chiều rộng"));
// console.log((2*(a+b)), a*b);

// 6
// let toan = Number(prompt("Nhập điểm toán"));
// let van = Number(prompt("Nhập điểm văn"));
// let anh = Number(prompt("Nhập điểm anh"));
// console.log(((toan+van+anh)/3).toFixed(2));

// 7
// let x, y;
// let tong = Number(prompt("Tổng"));
// let hieu = Number(prompt("Hiệu"));

// y = Number((tong - hieu)/2);
// x = Number(tong - y);

// console.log(x, y);

// 21
// while(true) {
//     let a = Number(prompt("Nhập a"));
//     let check = 1;
//     while (a <= 0 || !Number.isInteger(a)) {
//         a = Number(prompt("Nhập lại a nguyên"));
//     }
   
//     if (a < 2) check = 0;
//     if (a === 2 || a === 3) {
//         check = 1;
//         console.log("yeah");
//         break;
//     }
//     if (a % 2 === 0 || a % 3 === 0) check = 0;
//     for (let i = 5; i <= Math.sqrt(a); i+=6) {
//         if (a % i === 0 || a % (i+2) === 0) {
//             check = 0;
//             break;
//         }
//     }
//     console.log(check ? "yeah" : "nah" );

//     let keep = prompt(`Nữa k? (0 để thoát, tùy chọn để tiếp)`);
//     if (keep == 0) break;
// }

// 24
// let str = prompt("case:");
// let lower = str.toLowerCase();
// let UPPER = str.toUpperCase();
// let res1 = 0, res2 = 0, res3 = 0, res4 = 0;
// for (let i = 0; i < str.length; ++i) {
//     if (" " === str[i]) {
//         ++res4;
//         continue;
//     }
//     if (0 <= str[i] && str[i] <= 9) ++res3;
//     if (lower[i] !== UPPER[i]) {
//         if (lower[i] === str[i]) ++res1;
//         if (UPPER[i] === str[i]) ++res2;
//     }
// }
// console.log(res1, res2, res3, res4);

// 25
function validPass (a) {
    let lower = a.toLowerCase();
    let UPPER = a.toUpperCase();
    let res1 = 0, res2 = 0, res3 = 0;
    for (let i = 0; i < a.length; ++i) {
        if (0 <= a[i] && a[i] <= 9) ++res3;
        if (lower[i] !== UPPER[i]) {
            if (lower[i] === a[i]) ++res1;
            if (UPPER[i] === a[i]) ++res2;
        }
    }
    return (res1 === 0 || res2 === 0 || res3 === 0);
}

let check = 5;
let new_p;
while(true) {
    new_p = prompt("new");
    while (new_p.length < 6 || validPass(new_p)) new_p = prompt("Again ");
    let keep = prompt(`Nữa k? (0 để thoát, tùy chọn để tiếp)`);
    if (keep == 0) break;
}

while(check-- > 0){
    let pass = prompt("case:");
    if (pass !== new_p) continue;
    else {
        console.log(`HNY`);
        break;
    }
}