let dtb = Number(prompt("dtb: "));
let cdr;
if (0 <= dtb && dtb <= 10) {
    cdr = dtb >= 8 ? "Very gud" : 
    (6.5 <= dtb && dtb < 8) ? "Gud" :
    (5 <= dtb && dtb < 6.5) ? "Poor" : "Weak"
}
else { cdr = "Tào lao"; }
console.log(cdr); 