// dùng để biết nguyên mẫu là gì để  kế thừa
/*
VD, typeof của 1 array là object.
khi kiểm tra trong console sẽ thấy [[Prototype]]
bên trong prototype của array là 1 dòng nữa là object
=> Object là prototype của Array
*/
function SinhVien(fullName, ID, dateOfBirth, sex, homeTown) {
    this.fullName = fullName,
    this.ID = ID,
    this.dateOfBirth = dateOfBirth,
    this.sex = sex,
    this.homeTown = homeTown
    
    this.getInfo = () => {
        return `${this.fullName}, ${this.ID}, ${this.dateOfBirth}, ${this.sex}, ${this.homeTown}`;
    }
}

const sv1 = new SinhVien("Mốc", "39", 2004, "male", "Vietnam");
const sv2 = new SinhVien("Channel", "9", 2004, "female", "Vietnam");

// xem prototype của đối tượng
console.log(Object.getPrototypeOf(sv1));

// mọi hàm trong js đều có protoype
console.log(SinhVien.prototype);

// check
// c1
console.log(Object.getPrototypeOf(sv1) === SinhVien.prototype); // true
// c2
console.log(SinhVien.prototype.isPrototypeOf(sv1)); // true

// thêm phương thức vào prototype
SinhVien.prototype.getAge = function() {
    let today = new Date();
    return today.getFullYear() - this.dateOfBirth;
}

console.log(sv1);
console.log(sv1.getAge()); // 22

// thêm thuộc tính vào prototype
SinhVien.prototype.email = "test@gmail.com";
console.log(sv1.email); // test@gmail.com
console.log(sv1.hasOwnProperty("email")); // false
// do thêm vào proto của sv1, sv1 chỉ kế thừa email đó chứ k thực chât có email