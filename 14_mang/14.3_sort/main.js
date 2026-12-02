// arr.sort(compareFunction) (compareFunction tùy chọn)
// check giá trị unicode: charCodeAt()
let unsorted = ['c', 'b', 'd', 'a'];
for (let index of unsorted) {
    console.log(index.charCodeAt()); // 99, 98, 100, 97
}

// sort không compareFunction
// măc định xếp theo Unicode
// TH1: phần tử có 1 kí tự
console.log(unsorted.sort()); // [ 'a', 'b', 'c', 'd' ]

// TH2: phần tử có nhiều kí tự
/* so sánh kí tự đầu trước để xếp các kí tự như nhau
sau đó đến các kí tự sau, unicode < đứng trước */

let unsorted_2 = ['ab', 'bab', 'aab', 'ba'];
console.log(unsorted_2.sort());
/*
[ 'aab', 'ab', 'ba', 'bab' ]
1, do a < b => ab, aab, bab, ba
2, do b của ab > a của aab => aab, ab
   a của bab và ba như nhau => bab, ba
3, do b của bab > '' của ba => ba, bab
=> aab, ab, ba, bab
*/

// TH3: nếu sort theo số
let unsorted_3 = [9, 10000, 1];
console.log(unsorted_3.sort()); // [1, 10000, 9]
/*
1, do 1 < 9 => 10000, 1, 9
2, do 0 của 10000 > '' của 1 => 1, 10000
=> 1, 10000, 9 => không đúng kì vọng
*/

// sort với compareFunction (CE)
/*
nếu CE được cấp, sẽ nhận 2 đối số , hay gọi là a và b
CE(a,b) < 0 => a, b
CE(a,b) = 0 => thứ tự a, b ban đầu k đổi
CE(a,b) > 0 => b, a
*/
let unsorted_4 = [9, 3, 5, 4];
console.log(unsorted_4.sort((a, b) => b-a)); // 3, 4, 5, 9
/*
1, 9 | 3, 5, 4 (coi ptu đầu đã đc xếp vào bên trái, chưa xếp bên phải)
2, lấy 3, ptu đầu của ds chưa xếp, so với bên đã xếp: 3 < 9
=> 3, 9 | 5, 4
3, tiếp tục với 5, 5 < 9 => 3, 5, 9. 
Sau đó 5 > 3 => 0 đổi
=> 3, 5, 9 | 4
4, Cuối cùng 4 < 5 => 3, 4, 5, 9. 
so với 5 do dùng Binary search, so với số ở chính giữa dãy hiện có
sau đó chỉ cần so với các số còn lại của mạn đó => giảm số lần so sánh
(nếu so như bth ở bài này sẽ cần thêm 1 lần so 4 và 9 => chậm hơn) 
Sau đó 4 > 3 => 0 đổi
=> 3, 4, 5, 9
*/