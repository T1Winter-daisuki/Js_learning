// thong bao noi
// alert("xin chao");

// thong bao cho phep nhap lieu
/* prompt("ten cua ban:");
mặc định là str
nếu bấm cancel => null (dạng object)
nếu bấm ok => null (dạng string)
*/

// khai bao bien
var bienVar = 1;
let bienLet = 2;
const bienConst = 10; // const phai co gia tri khoi tao va khong the thay doi gia tri

// xuat bien
console.log(bienVar);
console.log(bienLet);
console.log(bienConst);

// thay doi gia tri cua bien 
bienVar = 5;
bienLet = 10;
console.log(bienVar);
console.log(bienLet);

//bienConst = 20; // tai day se bi loi
console.log(bienConst);

// scope của biến
// global: toàn cục, mọi nơi
// function: phạm vi trong hàm
// block: phim vi trong khối { }