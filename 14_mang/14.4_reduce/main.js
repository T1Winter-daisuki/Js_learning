// arr.reduce(function, initialValue)
// function force, initialValue optional
/*
function(accumulator, currentValue, currentIndex, array)
acc: na ná ++i trong for
curV: giống i trong for
curI (opt): chỉ số phần tử đang xử lí
arr (opt): mảng đc reduce
*/
let arr = [18, 36, 67];
let sum = arr.reduce(
    (accumulator, currentValue, currentIndex, array) => {
        return accumulator + currentValue;
    },
    0 // tùy chọn, không có sẽ mặc định lấy giá trị đàu tiên
);
console.log(sum); // 121

/*
rút gọn:
let sum = arr.reduce(
    (accumulator, currentValue) => accumulator + currentValue,
    1;
);
console.log(sum); 122
*/