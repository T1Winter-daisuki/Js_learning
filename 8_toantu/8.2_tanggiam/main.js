let i = 5;
/*
i = i + 1 = 6
x = i = 6
*/
let x = ++i;

let j = 5;
/*
y = j = 5;
j = j + 1 = 6
*/
let y = j++;

console.log(i, x, j, y); // 6 6 6 5

/*
Thứ tự: prefix(++i) -> còn lại -> gán gtri trước = -> postfix(i++)
VD:
*/
let a = 2, b = 3;
let c = a++ + --b + 1;
console.log(c);
/*
b1: --b = 3-1 = 2
b2: a + b + 1 = 2 + 2 + 1 = 5
b3: c = 5
b4: a++ = 2+1 = 3
*/