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
// function validPass (a) {
//     let lower = a.toLowerCase();
//     let UPPER = a.toUpperCase();
//     let res1 = 0, res2 = 0, res3 = 0;
//     for (let i = 0; i < a.length; ++i) {
//         if (0 <= a[i] && a[i] <= 9) ++res3;
//         if (lower[i] !== UPPER[i]) {
//             if (lower[i] === a[i]) ++res1;
//             if (UPPER[i] === a[i]) ++res2;
//         }
//     }
//     return (res1 === 0 || res2 === 0 || res3 === 0);
// }

// let check = 5;
// let new_p;
// while(true) {
//     new_p = prompt("new");
//     while (new_p.length < 6 || validPass(new_p)) new_p = prompt("Again ");
//     let keep = prompt(`Nữa k? (0 để thoát, tùy chọn để tiếp)`);
//     if (keep == 0) break;
// }

// while(check-- > 0){
//     let pass = prompt("case:");
//     if (pass !== new_p) continue;
//     else {
//         console.log(`HNY`);
//         break;
//     }
// }

// 29
// const year = prompt("year");
// const thisYear = new Date();
// if (!Number.isInteger(Number(year))) {
//     alert("Nah");
// }
// else alert(`I'm ${thisYear.getFullYear() - Number(year)} years old`);

// 30
// const time = Number(prompt("Time"));
// alert(`${time} mins left`); 
// let sec = time*60;
// let countdown = setInterval(() => {
//     let min = Math.floor(sec/60);
//     let secL = sec%60;
//     if (min < 10) min = "0" + min;
//     if (secL < 10) secL = "0" + secL;
//     console.log(`${min}:${secL}`);
//     if (sec <= 0) {
//         alert("Timeout");
//         clearInterval(countdown);
//     }
//     else
//         sec--;
// }, 1000);

// 31
// const today = new Date();
// const dayoff = new Date();
// dayoff.setDate(30);
// dayoff.setMonth(9);
// dayoff.setFullYear(2026);
// const timeOff = today.getTime() - dayoff.getTime();
// let timeSince = () => {
//     const sec = Math.floor(timeOff / 1000);
//     const min = Math.floor(sec / 60);
//     const hour = Math.floor(min / 60);
//     const day = Math.floor(hour / 24);
//     const month = Math.floor(day / 30);
//     const year = Math.floor(day / 365);
//     if (year < 1) {
//         if (month < 1) {
//             if (day < 1) {
//                 if (hour < 1) {
//                     if (min < 1)
//                         sec < 2 ? console.log(`Offline ${sec} sec ago`) 
//                         : console.log(`Offline ${sec} secs ago`);
//                     else
//                         min < 2 ? console.log(`Offline ${min} min ago`) 
//                         : console.log(`Offline ${min} mins ago`);
//                 }
//                 else
//                     hour < 2 ? console.log(`Offline ${hour} hour ago`) 
//                         : console.log(`Offline ${hour} hours ago`);
//             }
//             else
//                 day < 2 ? console.log(`Offline ${day} day ago`) 
//                         : console.log(`Offline ${day} days ago`);
//         }
//         else
//             month < 2 ? console.log(`Offline ${month} month ago`) 
//                         : console.log(`Offline ${month} months ago`);
//     }
//     else {
//         if (year > 1) console.log(`Offline ${year} years ago`);
//         else console.log(`Offline ${year} year ago`);
//     }
// }
// timeSince();

// 32
// while(true) {
//     let n = Number(prompt('Nhập n'));
//     while (n <= 0 || !Number.isInteger(n)) {
//         n = Number(prompt('Nhập lại n'));
//     }
//     let arr = new Array(Number(n));
//     for (let i = 0; i < arr.length; ++i) {
//         arr[i] = Number(prompt(`Nhập phần tử nguyên tại vị trí ${i}`));
//     }
//     console.log(arr);
//     break;
// }

// 33
while(true) {
    let n = Number(prompt('Nhập n'));
    while (n <= 0 || !Number.isInteger(n)) {
        n = Number(prompt('Nhập lại n'));
    }
    let arr = new Array(Number(n));
    for (let i = 0; i < arr.length; ++i) {
        arr[i] = Number(prompt(`Nhập phần tử nguyên tại vị trí ${i}`));
    }
    let t = Number(prompt('Nhập t'));
    console.log(arr);
    console.log(arr.reverse());
    console.log(arr.sort((a, b) => a-b));
    console.log(arr.reduce(
        (acc, curV) => acc + curV
    ));
    for (let i of arr) {
        if (i === t) {
            console.log(arr.indexOf(i));
            break;
        }
    }
    break;
}