let search = parseInt(prompt(
    `Chọn cách tìm kiếm:
    1. Theo tên
    2. Theo tác giả
    3. Theo NXB
    4. Theo tiêu đề`));
switch (search) {
    case 1:
        alert("Đã chọn tìm theo tên");
        break;
    case 2:
        alert("Đã chọn tìm theo tác giả");
        break;
    case 3:
        alert("Đã chọn tìm theo NXB");
        break;
    case 4:
        alert("Đã chọn tìm theo tiêu đề");
        break;
    default:
}