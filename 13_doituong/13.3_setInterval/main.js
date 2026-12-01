// cấu trúc như setTimeout, chỉ khác tên là setInterval()
// dùng để lặp lại hàm đã gọi trong x ms đã setup
// hủy lặp
let count = 3
let stopInterval = setInterval(() => {
    console.log(++count);
    if(count > 5) {
        console.log("end");
        clearInterval(stopInterval);
    }
}, 2000);