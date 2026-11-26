// while
// let n = prompt("Nhập n");
// console.log(n);
// while (isNaN(n) || n < 1 || n > 99 || n % 1 !== 0) {
//     n = prompt("Nhập lại n");
// }
// alert(`Đã nhập n = ${n}`);

// do while
// let i = 7;
// do {
//     console.log(i);
// } while(i < 7);

// while (true): gốc của truthy, infinity loop

// for: như C/C++

// 15
// let n = Number(prompt("Nhập n"));
// let gt4 = 1, gtW = 1;
// for (let i = 1; i <= n; ++i) {
//     gt4 *= i;
// }
// let i = 1;
// while (true) {
//     gtW *= i;
//     if (i < n) ++i;
//     else break;
// }
// console.log(`giai thừa của n với for là ${gt4}, với while là ${gtW}`);

// 16
// let a = Number(prompt("Nhập a"));
// if (a % 2 === 0) {
//     let tong = 0;
//     for (let i = 2; i <= a; i+=2) { tong += i; }
//     console.log(`Tổng chẵn từ 0 đến a: ${tong}`);
// } else {
//     console.log(`nah`);
// }

// 17
// let n = Number(prompt("Nhập n"));
// let tong = 0;
// if (n % 2 === 0) {
//     for (let i = 1; i < n; i+=2) {
//         if (i !== 3) tong += i;
//         else continue; //break;
//     }
// } else {
//     for (let i = 1; i <= n; i+=2) {
//         if (i !== 3) tong += i;
//         else continue; //break;
//     }
// }
// console.log(tong);

// 18
// let i = 12;
// let res = `Các số chia hết cho 3 từ 10 - 50:`;
// do {
//     res += ` ${i}`;
//     i += 3;
// } while (i < 50)
// console.log(res);

// 19
// let x = Number(prompt());
// let y = Number(prompt());
// let S = 0;
// for (let i = x; i <= y; ++i) {
//     let gt = 1;
//     for (let j = 2; j <= i; ++j) {
//         gt *= j;
//     }
//     S += gt;
// }
// console.log(S);

// 20
// let x = Number(prompt());
// let y = Number(prompt());
// let res = ``;
// if (x === 1) x++; 
// for (let i = x; i <= y; ++i) {
//     let sum = 0;
//     for (let j = 1; j <= i/2; ++j) {
//         if (i % j === 0) sum += j;
//     }
//     if (sum === i) res += `${i} `;
// }
// console.log(res);