let a = 25;
console.log(Math.sqrt(a)); // 5

let x = 2, y = 3;
console.log(Math.pow(2, 3)); // 8

let z = -10;
console.log(Math.abs(z)); // 10

let ceil = 8.45;
let floor = 8.96;
console.log(Math.ceil(ceil), Math.floor(floor)); // 8 9

let round = 7.4;
console.log(Math.round(round)); // 7 (>= .5 thì lên 8)

let pi = Math.PI;
console.log(pi.toFixed(2)); 
// 3.14 (làm tròn đến x và đây là str, k phải num)

let min = -1, Max = 1;
console.log(Math.min(min, Max), Math.max(min, Max)); // -1 1

let random = Math.random();
// random() chỉ chạy từ [0; 1)
console.log(random);
// muốn chạy đến bao nhiêu * đến bấy nhiêu.
// muốn bắt đầu từ bao nhiêu + với bấy nhiêu