const myName = "Mốc";
let myAge = 22;

// Cách 1
console.log("Tên của tôi là: " + myName + ", tôi " + myAge + " tuổi.");
// Cách 2 Không có cách xóa khoảng trắng thừa nếu dùng cách này
console.log("Tên của tôi là:", myName, ", tôi", myAge, "tuổi."); 
// Cách 3
console.log(`Tên của tôi là: ${myName}, tôi ${myAge} tuổi.`);
// Cách 4
console.log(`Tên của tôi là: %s, tôi %s tuổi.`, myName, myAge);