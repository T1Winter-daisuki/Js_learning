// Mặc định Date() trả về: DotW M D Y hh:mm:ss GMT (trên web)
// trả về chuỗi ISO trên terminal: Y-M-D-Thh:mm:ss.msZ
// let today = new Date();  // 2026-12-01T02:58:02.344Z
// console.log(today); // Type Object
// console.log(today.getFullYear());
// console.log(today.getMonth()+1);
// getDate|Hours|Minutes|Seconds|Miliseconds()

// Timestamp từ mốc 0: 1/1/1970 00:00:00
// Lấy timestamp để tìm ngày
// let moc0 = new Date(0); // 1/1/1970 00:00:00
// console.log(moc0);
// let getTimeStamp = today.getTime(); // 1796093882344
// console.log(getTimeStamp);
// let dayAtTimeStamp = new Date(1796093882344); 
// console.log(dayAtTimeStamp); // => today

// có thể set new Date
// c1
let gptDay = new Date(2022, 10, 31);
// c2
let gemDay = new Date("2023-12-06T01:23:45"); // c2
// c3
let newDay = new Date(); // nếu k set, mặc định của today
newDay.setFullYear(2020);
newDay.setMonth(2);
console.log(gptDay); // => 11/31/2022
console.log(gemDay); // => 12/06/2023 01:23:45
console.log(newDay); // => 01/03/2020 10:21:41

// set định dạng:
// c1: dùng today.toLocaleDateString() để chuyển về dạng DD/MM/YYYY
// c2: dùng in chuỗi
console.log(`Ngày ${newDay.getDate()}/Tháng ${
    newDay.getMonth()+1}/Năm ${newDay.getFullYear()}`);
// thêm 0 vào trước D < 10 || M < 10
let chuanHoaDate = newDay.getDate() < 10 ? "0" : "";
let chuanHoaMonth = newDay.getMonth() < 9 ? "0" : "";
console.log(`Ngày ${chuanHoaDate}${newDay.getDate()}/Tháng ${
    chuanHoaMonth}${newDay.getMonth()+1}/Năm ${newDay.getFullYear()}`);