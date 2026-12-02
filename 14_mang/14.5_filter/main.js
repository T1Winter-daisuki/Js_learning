// arr.filter(function)
// filter chỉ quan tâm truthy || falsy để giữ || bỏ phần tử gốc
// không đổi giá trị mảng ban đầu

// function (currentValue, currentIndex(opt), array(opt))

let num = [1, 2, 3, 4, 5];
let evenNum = num.filter(
    (a) =>  a % 2 === 0
);
console.log(evenNum);
console.log(num);