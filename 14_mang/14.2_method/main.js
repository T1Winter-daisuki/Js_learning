// concat: như str

// push // đổi mảng gốc
let elements = ["Anemo", "Geo", "Electro", "Dendro", "Hydro", "Pyro", "Cryo"];
elements.push("Lunar");
console.log(elements[elements.length-1]); // Lunar

// unshift (ngược lại của push) // đổi mảng gốc
let trailblazers = ["Caelus/Stelle", "March 7th", "Dan Heng", "Himeko", "Welt"];
trailblazers.unshift("Pom Pom");
console.log(trailblazers[0]); // Pom Pom

// pop: trả về phần tử cuối bị xóa // đổi mảng gốc
let solarSystem = ["Sun", "Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];
console.log(solarSystem.pop()); // Pluto

// shift (ngược lại của pop) // đổi mảng gốc
let ITIS = ["D22", "D23", "D24", "D25", "D26"];
console.log(ITIS.shift()); // D22

// slice: tạo bản sao của mảng gốc, cắt chuỗi đó (startIndex, endIndex-1);
let num = [1, 2, 3, 4, 5, 2];
let num2 = num.slice(1, 4);
console.log(num2); // [2, 3, 4]

// includes() trả về T/F
console.log(num.includes(6)); // false

// indexOf() trả về index phần tử xuất hiện lần đầu, -1 nếu k có
console.log(num.indexOf(2)); 
// lastIndexOf() ngược lại của indexOf()
console.log(num.lastIndexOf(6));

// reverse() đảo ngược mảng gốc

// join(separator): nối các phần tử thành chuỗi, phân tách bởi "separator"
// mặc định sepa là "," // không đổi mảng gốc
console.log(num.join()); // "1, 2, 3, 4, 5, 2" // str
console.log(num.join(" + ")); // "1 + 2 + 3 + 4 + 5 + 2" 

// arr.splice(start, deleteCount, item1, item2,...):
// start: bắt đầu từ, nếu âm thì từ cuối cùng
// deleteCount: Int, chỉ định số lượng phần tử bị xóa, từ start
// item 1, 2...: phần tử mới được thêm từ start(có thể k có)
let skills = ["q", "r", "e", "space"];
let del = skills.slice();
del.splice(0, 3)
console.log(del); // ['space']

skills.splice(-3, 3, "w", "e", "r"); // [q w e r]
console.log(skills);