let so = Number(prompt("Nhập 1 số"));
console.log(so); 
// nếu nhập cả ký tự => NaN

console.log(isNaN(so));
/*
Nếu là str => NaN => không chuyển về số được => true
Nếu là num => chuyển về số được => false
Nếu là null || " " || "" => chuyển về 0 => false
nếu là true || false => chuyển về 1 || 0 => false
*/

// Number.isNaN() để kiểm tra value truyền vào có giá trị NaN?
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN("abc" / "xyz")); // true
console.log(Number.isNaN(0 / 0)); // true
console.log(Number.isNaN({ })); // false