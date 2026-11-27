// nối chuỗi: s1.concat(s2, s3,...)
let s1 = "Họ", s2 = "và", s3 = "tên";
console.log(s1.concat(" ", s2, " ", s3));

// in hoa, in thường chuỗi: s1.toUpper/LowerCase()

// chuỗi ở index muốn chọn: s1.charAt(index)

// thay chuỗi: s1.replace(old, new);
console.log(s1.replace("Họ", "Tôi là").concat(" ", s2.replace("và", "ai"), " ", s3.replace("tên", "trong em")));

// để thay toàn bộ các từ giống nhau, dùng biểu thức chính quy.
// VD /str/g
let string = "học, học nữa, học mãi";
console.log(string.replace(/học/g, "ngủ"));

// lặp chuỗi s1.repeat(x);
console.log(s1.repeat(4));

// search chuỗi
// tìm xuất hiện đầu tiên: s1.indexOf(search value, [từ index]);
console.log(string.indexOf("ọ", 2));

// tìm xuất hiện cuối cùng: s1.lastIndexOf(search value, [đến index])
console.log(string.lastIndexOf("ọ", string.length));

// tìm chuỗi trong chuỗi: s1.includes(search value, [từ index]);
console.log(string.includes("nữa", 5)); // trả true/false

// chuỗi có bắt đầu bằng chuỗi yc: s1.startsWith(searchValue, [từ Index]);
// chuỗi có kết thúc bằng chuỗi yc: s1.endsWith(searchValue, [đến Index]);
console.log(string.startsWith("mãi", 18));
console.log(string.endsWith("nữa", 12));

// tách chuỗi: s1.split(" ");
console.log(string.split(", "));