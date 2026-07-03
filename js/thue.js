function tinhThue() {

    let ten = document.getElementById("hoTenThue").value;

    let thuNhap = Number(document.getElementById("thuNhap").value);

    let nguoiPT = Number(document.getElementById("nguoiPhuThuoc").value);

    let thuNhapChiuThue = thuNhap - 4000000 - nguoiPT * 1600000;

    let thue = 0;

    if (thuNhapChiuThue <= 60000000) {
        thue = thuNhapChiuThue * 0.05;
    }
    else if (thuNhapChiuThue <= 120000000) {
        thue = thuNhapChiuThue * 0.1;
    }
    else if (thuNhapChiuThue <= 210000000) {
        thue = thuNhapChiuThue * 0.15;
    }
    else if (thuNhapChiuThue <= 384000000) {
        thue = thuNhapChiuThue * 0.2;
    }
    else if (thuNhapChiuThue <= 624000000) {
        thue = thuNhapChiuThue * 0.25;
    }
    else if (thuNhapChiuThue <= 960000000) {
        thue = thuNhapChiuThue * 0.3;
    }
    else {
        thue = thuNhapChiuThue * 0.35;
    }

    document.getElementById("ketQuaThue").innerHTML =
        "👉 Họ Tên: " + ten + " ; Tiền thuế thu nhập cá nhân: " + thue.toLocaleString('en-US') + " VNĐ";

}