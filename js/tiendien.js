
function tinhTienDien() {

    let ten = document.getElementById("hoTenDien").value;
    let kw = Number(document.getElementById("soKw").value);

    let tien = 0;

    if (kw <= 50) {
        tien = kw * 500;
    }
    else if (kw <= 100) {
        tien = 50 * 500 + (kw - 50) * 650;
    }
    else if (kw <= 200) {
        tien = 50 * 500 + 50 * 650 + (kw - 100) * 850;
    }
    else if (kw <= 350) {
        tien = 50 * 500 + 50 * 650 + 100 * 850 + (kw - 200) * 1100;
    }
    else {
        tien = 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (kw - 350) * 1300;
    }

    document.getElementById("ketQuaTienDien").innerHTML =
        "👉 Họ Tên: " + ten + " ; Tiền Điện: " + tien.toLocaleString('en-US') + " VNĐ";

}