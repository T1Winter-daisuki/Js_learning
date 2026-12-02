// Object.keys(obj): trả về mảng các keys
let me = {name: "Mốc", age: "22"};
console.log(Object.keys(me)); // ["name", "age"]

// Object.values(obj): trả về mảng các values
console.log(Object.values(me)); // ["Mốc", "22"]

// Object.entries(obj): trả về mảng các cặp key, value
console.log(Object.entries(me)); // [["name", "Mốc"], ["age", "22"]]

// Object.assign(target, source) để chép các thuộc tính của source vào target
let res = Object.assign(me, {sex: "male"});
console.log(me); // lúc này me có thêm sex
console.log(res); // giờ res có thuộc tính của me
// có thể dùng spread để  sao chép thuộc tính
let res2 = {...me, address: "Vietnam"};
console.log(me); // k có address
console.log(res2); // có address
/*
=> nếu dùng assign, object của target sẽ bị sửa các thuộc tính gốc
spread sẽ tạo bản sao target để tương tác, không ảnh hưởng thuộc tính gốc
*/

// Object.hasOwnProperty(prop): trả về T/F dựa trên prop được kiểm tra có trong đối tượng không
console.log(me.hasOwnProperty("age")); // T
console.log(me.hasOwnProperty("job")); // F

// Object.freeze(obj): là đối tượng k thể bị cud nữa
// Object.freeze(me);
// delete me.sex;
// console.log(me); // vẫn còn sex

// Object.seal(obj): chỉ cho u
Object.seal(me);
delete me.sex;
me.age = 23;
console.log(me); // vẫn còn sex, nhưng != tuổi