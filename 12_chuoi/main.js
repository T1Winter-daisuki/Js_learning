// index chuỗi (từ 0)
let ten = "Mốc"
console.log(ten[1]);

// string.length
let s = "abcd";
console.log(s.length);

// let message = prompt();
// if (message.length > 10) console.log(`Nhập quá ${message.length - 10} kí tự`);
// else console.log(`Nhập thiếu ${10 - message.length} kí tự`);

// cắt chuỗi
// string.slice(1st, end-1)
let s1 = "123456789";
let cut = s1.slice(1, 5); // từ s1[1] = 2 -> s1[4] = 5
console.log(cut);

// string.substring(1st, end-1) như slice
/* 
điểm khác: 
1,
nếu end-1 < 1st thì subtring tự đổi vị trí.
VD: cut = s1.substring(5, 1) // = s1.substring(1, 5);
=> kết quả của cut cùng là 2345
slice thì không => kq sẽ là chuỗi rỗng
VD: cut = s1.slice(1, 5) = 2345
còn cut = s1.slice(5, 1) = " "
2,
nếu 1st và end-1 âm thì subtring tự chuyển về 0.
VD: cut = s1.subtring(5, -1) // = s1.substring(5, 0) = s1.substring(0, 5)
=> kết quả là 12345
VD2: cut = s1.substring(-5, -1) // = s1.substring(0, 0) => " "
slice thì đếm từ cuối chuỗi
VD: cut = s1.slice(-5, -1)
=> kết quả là 5678
*/

// string.trim(): cắt space đầu đuôi
let s2 = "   Hello     ";
console.log(s2.trim()); // => "Hello"

// string.trimEnd()
console.log(s2.trimEnd()); // => "   Hello"

// string.trimStart()
console.log(s2.trimStart()); // => "Hello     "