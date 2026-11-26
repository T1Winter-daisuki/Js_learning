// let dtb = Number(prompt("Nhập điểm"));
// if (dtb >= 5.0) {
//     console.log("Bạn đã đỗ");
// } else {
//     console.log("Trượt");
// }

// 1, bmi
// let h = Number(prompt("Cao (cm)"));
// let w = Number(prompt("Nặng (kg)"));
// let b = w/((h/100)**2);
// if (b < 15) {
//     console.log("Qua gay");
// } else if (b >= 15 && b < 16) {
//     console.log("Gay");
// } else if (b >= 16 && b < 18.5) {
//     console.log("Hoi gay");
// } else if (b >= 18.5 && b < 25) {
//     console.log("Ok");
// } else if (b >= 25 && b < 30) {
//     console.log("Hoi piggy");
// } else if (b >= 30 && b < 35) {
//     console.log("Piggy");
// } else {
//     console.log("????");
// }

// 2, nhuận
// let y = Number(prompt("Năm"));
// if (y > 0) {
//     if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) {
//         console.log("nhuận");
//     } else {
//         console.log("nah");
//     }
// } else {
//     console.log("nah");
// }

// 3, tháng
// let m = parseInt(prompt("Tháng"));
// if (m > 0 && m <= 12) {
//     if (m == 2) {
//         let y = Number(prompt("Năm"));
//         if (y > 0) {
//             if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) {
//                 console.log(29);
//             } else {
//                 console.log(28);
//             }
//         } else {
//             console.log("Nhập lại");
//         }
//     }
//     else if (m != 4 || m != 6 || m != 9 || m != 11) {
//         console.log(31);
//     }
//     else { console.log(30); }
// } else { console.log("Nhập lại"); }

// 4, ptb2
// let a = Number(prompt("a"));
// let b = Number(prompt("b"));
// let c = Number(prompt("c"));
// if (a === 0) {
//     if (b === 0) {
//         if (c === 0) { console.log("vô số n0"); }
//         else { console.log("vô n0"); }
//     } else {
//         console.log(-c/b);
//     }
// } else {
//     const d = b**2 - 4*a*c;
//     if (d < 0) { console.log("vô n0"); }
//     else if (d === 0) { console.log(`n0 kép x1 = x2 = ${-b/(2*a)}`); }
//     else {
//         console.log(`x1 = ${(-b + Math.sqrt(d))/(2*a)} và x2 = ${(-b - Math.sqrt(d))/(2*a)}`);
//     }
// }

// 5, quý 
// let m = parseInt(prompt("Tháng"));
// if (m > 0 && m <= 12) {
//     if (m <= 3) { console.log(1); }
//     else if (m <= 6) { console.log(2); }
//     else if (m <= 9) { console.log(3); }
//     else { console.log(4); }
// }