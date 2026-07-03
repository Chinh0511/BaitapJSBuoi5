function quanLyTuyenSinh() {
    var e = document.getElementById("diemChuan").value
      , n = Number(document.getElementById("khuVuc").value)
      , t = Number(document.getElementById("doiTuong").value)
      , u = Number(document.getElementById("mon1").value)
      , c = Number(document.getElementById("mon2").value)
      , l = Number(document.getElementById("mon3").value)
      , m = !0;
    if (m &= checkScore(u) && checkScore(c) && checkScore(l)) {
        var o = u + c + l + (n + t);
        document.getElementById("ketQuaTuyenSinh").innerHTML = o >= e ? "Bạn đã đậu. Tổng điểm: " + o : "Bạn đã rớt. Tổng điểm: " + o
    } else
        document.getElementById("ketQuaTuyenSinh").innerHTML = "Bạn đã rớt. Do có điểm nhỏ hơn hoặc bằng 0"
}
function checkScore(e) {
    return !(e <= 0)
}

