// Mặc định Date() trả về: DotW M D Y hh:mm:ss GMT (trên web)
// trả về chuỗi ISO trên terminal: Y-M-D-Thh:mm:ss.msZ
let today = new Date();  // 2026-12-01T02:58:02.344Z
console.log(today); // Type Object
console.log(today.getFullYear());
console.log(today.getMonth()+1);
// getDate|Hours|Minutes|Seconds|Miliseconds()

// Timestamp từ mốc 0: 1/1/1970 00:00:00
// Lấy timestamp để tìm ngày
let moc0 = new Date(0); // 1/1/1970 00:00:00
console.log(moc0);
let getTimeStamp = today.getTime(); // 1796093882344
console.log(getTimeStamp);
let dayAtTimeStamp = new Date(1796093882344); 
console.log(dayAtTimeStamp); // => today