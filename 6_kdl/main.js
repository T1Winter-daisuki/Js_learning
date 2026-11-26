// String
let myString = "Nhay kep";
let myString2 = 'Nhay don';
let myString3 = `Nhay nguoc`;

console.log(myString);
console.log(myString2);
console.log(myString3);

// xem kdl cua bien
console.log(typeof myString);

// Number
let soNguyen = 10;
let soThuc = 0.5;

console.log(soNguyen);
console.log(typeof soThuc);

// Boolean
let check = true;
console.log(typeof check);

// Undefined
let undefinedVar;
console.log(undefinedVar); // in ra undefined
console.log(typeof undefinedVar);

// Null
let nullVar = null;
console.log(nullVar);
console.log(typeof nullVar); // in ra object (loi cua Js)
/*
Việc typeof null trả về "object" là do khi lập trình từ C nguyên thủy, 
các giá trị được lưu ở dạng 32bit với 29bit đầu là giá trị thật còn 3bit cuối là kiểu dữ liệu.
trong đó object là x1x2x3...x29000, còn null là 32bit 0.
Typeof kiểm tra 3 bit cuối, ở điểm này object và null đều giống nhau.
Họ không sửa lỗi này vì nó sẽ phá vỡ các chương trình cũ => giu nguyen in ra object.
*/

/*
truthy và falsy
VD: if(var), while(1)...
được chuyển sang boolean để check đk như true false.
8 falsy: +-0, 0n, null, NaN, undefined, false, ""
("" là falsy, " " hoặc "  "... truthy)
*/