// khai báo c1
// khai báo mảng rỗng
let arr1 = []; // []
console.log(arr1);
// khai báo mảng có giá trị
let arr2 = ["1", 1, true]; // [ '1', 1, true ]
console.log(arr2);

// khai báo c2 với Constructor
let arr3 = new Array(); // []
console.log(arr3);
let arr4 = new Array("0", 0, false); // [ '0', 0, false ]
console.log(arr4);
let arr5 = new Array(2); // [ <x empty items> ] = mảng có độ dài cố định là (x)
console.log(arr5);

// arr.length như str.length
// truy xuất arr[i] như str
// update data qua index: arr[2] = 2;

// duyệt mảng
// c1: for (let i = 0; i < arr.length; ++i) {}
// c2: for...of: chỉ xem, không thay đổi được giá trị (dùng xuất)

let elements = ["Anemo", "Geo", "Electro", "Dendro", "Hydro", "Pyro", "Cryo"];
for (let element of elements) {
    console.log(element);
}