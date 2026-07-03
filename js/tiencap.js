
function doiLoaiKhachHang() {

    let loai = document.getElementById("loaiKhachHang").value;
    let oKetNoi = document.getElementById("soKetNoi");

    if (loai === "doanhNghiep") {
        oKetNoi.style.display = "block";
    } else {
        oKetNoi.style.display = "none";
        oKetNoi.value = "";
    }

}

// Tính tiền cáp
function tinhTienCap() {

    let loai = document.getElementById("loaiKhachHang").value;
    let maKH = document.getElementById("maKhachHang").value;
    let soKenh = Number(document.getElementById("soKenh").value);
    let soKetNoi = Number(document.getElementById("soKetNoi").value);

    let tongTien = 0;

    if (loai === "") {
        alert("Vui lòng chọn loại khách hàng!");
        return;
    }

    // Nhà dân
    if (loai === "nhaDan") {

        tongTien = 4.5 + 20.5 + soKenh * 7.5;

    }

    // Doanh nghiệp
    else {

        let phiXuLy = 15;
        let phiDichVu = 75;

        // Nếu nhiều hơn 10 kết nối
        if (soKetNoi > 10) {

            phiDichVu += (soKetNoi - 10) * 5;

        }

        tongTien = phiXuLy + phiDichVu + soKenh * 50;

    }

    document.getElementById("ketQuaTienCap").innerHTML =
        "👉 Mã khách hàng: " + maKH  +
        "; Tiền cáp: $" + tongTien.toFixed(2);

}