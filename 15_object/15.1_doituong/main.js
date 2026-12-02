/*
obj có phương thức và thuôc tính riêng.
thuộc tính: biến (đặc điểm của obj)
phương thức: hàm (hành vi của đối tượng)
*/
// khai báo
let today = new Date();
let student = {
    fullName: "Mốc Channel",
    birthYear: 2004,
    address: {
        city: "Hanoi",
        country: "Vietnam",
    },
    scores: [8, 8, 8],
    getAge: function() {
        return today.getFullYear() - this.birthYear;
    },
    getAge2: function() {
        this.age = today.getFullYear() - this.birthYear;
        return this.age;
    },
    avgScore: function() {
        sum = this.scores.reduce(
            (acc, curV) => acc+curV
        )
        return (sum/3).toFixed(2);
    }
}
let teacher = {
    "1name": "X",
    "@Dob": "1/1/1970"
}

// truy xuất thuộc tính
// c1: dùng tênobject.thuộctính
console.log(student.fullName);
// c2: với các tt tên vi phạm quy tắc
console.log(teacher["1name"]);

// Sử dụng [] để truy cập vào thuộc tính có biến là động (!tĩnh) tương ứng.
// let inputKey = prompt("Mời nhập key (fullName, address, birthYear, scores");
// if (student[inputKey])
//     console.log(student[inputKey]);
// else 
//     console.log("nah");

// truy xuất phương thức
console.log(student.getAge2());
console.log(student.age);
/*
với các thuộc tính được sinh ra mới từ phương thức mà chưa có trong
đối tượng thì cần truy xuất phương thức đó ra trước rồi mới gọi được
thuộc tính đó ra để không bị lỗi
*/
console.log(student.avgScore());

// cud thuộc tính
// c
student.github = "T1Winter-daisuki"; // c1
student["youtube"] = "Mốc Channel"; // c2
console.log(student); // lúc này sẽ có thêm github và ytb trong student

// d
delete student.github;
console.log(student); // lúc này github đã bị xóa khỏi student

// u
// như gán giá trị cho biến thông thường.