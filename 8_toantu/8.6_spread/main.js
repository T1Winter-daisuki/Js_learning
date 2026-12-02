// clone mảng như slice()
let arr1 = [1, 2, 3];
let clone = [...arr1];
clone[0] = 4;
console.log(arr1); // [1, 2 ,3]
console.log(clone); // [4, 2, 3]

// truyền đối số vào hàm
let sum = (a, b, c) => { return a+b+c; }
console.log(sum(...arr1)); // 6

// kết hợp mảng
let arr2 = [4, 5, 6];
let combine = [...arr1, ...arr2];
console.log(combine); // [1, 2, 3, 4, 5, 6]

// tạo mảng mới và thêm phần tử
let better = [...arr1, 4];
console.log(better); // [1, 2, 3, 4]

// chuyển iterable (có thể duyệt được) thành mảng
let name = "Mốc";
let chars = [...name];
console.log(chars); // ['M', 'ố', 'c']