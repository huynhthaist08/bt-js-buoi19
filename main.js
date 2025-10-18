class NhanVien {
    constructor(
        taiKhoan,
        hoTen,
        email,
        matKhau,
        ngayLam,
        luongCB,
        chucVu,
        gioLam
    ) {
        this.taiKhoan = taiKhoan;
        this.hoTen = hoTen;
        this.email = email;
        this.matKhau = matKhau;
        this.ngayLam = ngayLam;
        this.luongCB = luongCB;
        this.chucVu = chucVu;
        this.gioLam = gioLam;

        this.tongLuong = this.tinhTongLuong();

        this.xepLoai = this.xepLoaiNhanVien();
    }

    tinhTongLuong() {
        if (this.chucVu === "Sếp") {
            return this.luongCB * 3;
        } else if (this.chucVu === "Trưởng phòng") {
            return this.luongCB * 2;
        } else if (this.chucVu === "Nhân viên") {
            return this.luongCB * 1;
        }
        return this.luongCB;
    }

    xepLoaiNhanVien() {
        const gio = parseFloat(this.gioLam);

        if (gio >= 192) {
            return "Xuất sắc";
        } else if (gio >= 176) {
            return "Giỏi";
        } else if (gio >= 160) {
            return "Khá";
        } else {
            return "Trung bình";
        }
    }
}

class QuanLyNhanVien {
    constructor() {
        this.danhSach = [];
    }

    themNhanVien(nhanVien) {
        this.danhSach.push(nhanVien);
    }

    timNhanVien(taiKhoan) {
        return this.danhSach.find((nv) => nv.taiKhoan === taiKhoan);
    }

    xoaNhanVien(taiKhoan) {
        const index = this.danhSach.findIndex((nv) => nv.taiKhoan === taiKhoan);
        if (index !== -1) {
            this.danhSach.splice(index, 1);
            return true;
        }
        return false;
    }

    capNhatNhanVien(nhanVien) {
        const index = this.danhSach.findIndex(
            (nv) => nv.taiKhoan === nhanVien.taiKhoan
        );
        if (index !== -1) {
            this.danhSach[index] = nhanVien;
            return true;
        }
        return false;
    }

    timKiemTheoLoai(tuKhoa) {
        const keyword = tuKhoa.toLowerCase().trim();
        return this.danhSach.filter((nv) =>
            nv.xepLoai.toLowerCase().includes(keyword)
        );
    }
}

class Validation {
    kiemTraRong(value, errorId, tenField) {
        if (value.trim() === "") {
            document.getElementById(
                errorId
            ).innerText = `${tenField} không được để trống`;
            document.getElementById(errorId).style.display = "block";
            return false;
        }
        document.getElementById(errorId).innerText = "";
        document.getElementById(errorId).style.display = "none";
        return true;
    }

    kiemTraTaiKhoan(value, errorId) {
        const pattern = /^[0-9]{4,6}$/;
        if (!pattern.test(value)) {
            document.getElementById(errorId).innerText =
                "Tài khoản phải từ 4-6 ký số";
            document.getElementById(errorId).style.display = "block";
            return false;
        }
        document.getElementById(errorId).innerText = "";
        document.getElementById(errorId).style.display = "none";
        return true;
    }

    kiemTraTen(value, errorId) {
        const pattern =
            /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ\s]+$/;
        if (!pattern.test(value)) {
            document.getElementById(errorId).innerText =
                "Tên phải là chữ, không để trống";
            document.getElementById(errorId).style.display = "block";
            return false;
        }
        document.getElementById(errorId).innerText = "";
        document.getElementById(errorId).style.display = "none";
        return true;
    }

    kiemTraEmail(value, errorId) {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(value)) {
            document.getElementById(errorId).innerText =
                "Email phải đúng định dạng";
            document.getElementById(errorId).style.display = "block";
            return false;
        }
        document.getElementById(errorId).innerText = "";
        document.getElementById(errorId).style.display = "none";
        return true;
    }

    kiemTraMatKhau(value, errorId) {
        const pattern =
            /^(?=.*[0-9])(?=.*[a-zA-Z])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,10}$/;
        if (!pattern.test(value)) {
            document.getElementById(errorId).innerText =
                "Mật khẩu 6-10 ký tự, chứa ít nhất 1 số, 1 chữ, 1 ký tự đặc biệt";
            document.getElementById(errorId).style.display = "block";
            return false;
        }
        document.getElementById(errorId).innerText = "";
        document.getElementById(errorId).style.display = "none";
        return true;
    }

    kiemTraNgay(value, errorId) {
        const pattern = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;
        if (!pattern.test(value)) {
            document.getElementById(errorId).innerText =
                "Ngày làm phải đúng định dạng mm/dd/yyyy";
            document.getElementById(errorId).style.display = "block";
            return false;
        }
        document.getElementById(errorId).innerText = "";
        document.getElementById(errorId).style.display = "none";
        return true;
    }

    kiemTraLuong(value, errorId) {
        const luong = parseFloat(value);
        if (isNaN(luong) || luong < 1000000 || luong > 20000000) {
            document.getElementById(errorId).innerText =
                "Lương cơ bản từ 1.000.000 - 20.000.000";
            document.getElementById(errorId).style.display = "block";
            return false;
        }
        document.getElementById(errorId).innerText = "";
        document.getElementById(errorId).style.display = "none";
        return true;
    }

    kiemTraChucVu(value, errorId) {
        if (value === "Chọn chức vụ") {
            document.getElementById(errorId).innerText =
                "Vui lòng chọn chức vụ";
            document.getElementById(errorId).style.display = "block";
            return false;
        }
        document.getElementById(errorId).innerText = "";
        document.getElementById(errorId).style.display = "none";
        return true;
    }

    kiemTraGioLam(value, errorId) {
        const gio = parseFloat(value);
        if (isNaN(gio) || gio < 80 || gio > 200) {
            document.getElementById(errorId).innerText =
                "Giờ làm từ 80 - 200 giờ";
            document.getElementById(errorId).style.display = "block";
            return false;
        }
        document.getElementById(errorId).innerText = "";
        document.getElementById(errorId).style.display = "none";
        return true;
    }
}

const quanLy = new QuanLyNhanVien();
const validation = new Validation();

function hienThiDanhSach(danhSach = quanLy.danhSach) {
    let html = "";

    danhSach.forEach((nv) => {
        html += `
            <tr>
                <td>${nv.taiKhoan}</td>
                <td>${nv.hoTen}</td>
                <td>${nv.email}</td>
                <td>${nv.ngayLam}</td>
                <td>${nv.chucVu}</td>
                <td>${nv.tongLuong.toLocaleString("vi-VN")} VNĐ</td>
                <td>${nv.xepLoai}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="suaNhanVien('${
                        nv.taiKhoan
                    }')">
                        <i class="fa fa-edit"></i>
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="xoaNhanVien('${
                        nv.taiKhoan
                    }')">
                        <i class="fa fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("tableDanhSach").innerHTML = html;
}

function layThongTinTuForm() {
    const taiKhoan = document.getElementById("tknv").value;
    const hoTen = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const matKhau = document.getElementById("password").value;
    const ngayLam = document.getElementById("datepicker").value;
    const luongCB = parseFloat(document.getElementById("luongCB").value);
    const chucVu = document.getElementById("chucvu").value;
    const gioLam = parseFloat(document.getElementById("gioLam").value);

    return new NhanVien(
        taiKhoan,
        hoTen,
        email,
        matKhau,
        ngayLam,
        luongCB,
        chucVu,
        gioLam
    );
}

function validateForm(isUpdate = false) {
    let isValid = true;

    const taiKhoan = document.getElementById("tknv").value;
    const hoTen = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const matKhau = document.getElementById("password").value;
    const ngayLam = document.getElementById("datepicker").value;
    const luongCB = document.getElementById("luongCB").value;
    const chucVu = document.getElementById("chucvu").value;
    const gioLam = document.getElementById("gioLam").value;

    isValid &=
        validation.kiemTraRong(taiKhoan, "tbTKNV", "Tài khoản") &&
        validation.kiemTraTaiKhoan(taiKhoan, "tbTKNV");

    if (!isUpdate) {
        const nv = quanLy.timNhanVien(taiKhoan);
        if (nv) {
            document.getElementById("tbTKNV").innerText =
                "Tài khoản đã tồn tại";
            document.getElementById("tbTKNV").style.display = "block";
            isValid = false;
        }
    }

    isValid &=
        validation.kiemTraRong(hoTen, "tbTen", "Họ tên") &&
        validation.kiemTraTen(hoTen, "tbTen");

    isValid &=
        validation.kiemTraRong(email, "tbEmail", "Email") &&
        validation.kiemTraEmail(email, "tbEmail");

    isValid &=
        validation.kiemTraRong(matKhau, "tbMatKhau", "Mật khẩu") &&
        validation.kiemTraMatKhau(matKhau, "tbMatKhau");

    isValid &=
        validation.kiemTraRong(ngayLam, "tbNgay", "Ngày làm") &&
        validation.kiemTraNgay(ngayLam, "tbNgay");

    isValid &=
        validation.kiemTraRong(luongCB, "tbLuongCB", "Lương cơ bản") &&
        validation.kiemTraLuong(luongCB, "tbLuongCB");

    isValid &= validation.kiemTraChucVu(chucVu, "tbChucVu");

    isValid &=
        validation.kiemTraRong(gioLam, "tbGiolam", "Giờ làm") &&
        validation.kiemTraGioLam(gioLam, "tbGiolam");

    return isValid;
}

function resetForm() {
    document.getElementById("tknv").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("datepicker").value = "";
    document.getElementById("luongCB").value = "";
    document.getElementById("chucvu").value = "Chọn chức vụ";
    document.getElementById("gioLam").value = "";

    const errors = document.querySelectorAll(".sp-thongbao");
    errors.forEach((error) => {
        error.innerText = "";
        error.style.display = "none";
    });
}

document.getElementById("btnThemNV").onclick = function () {
    if (validateForm(false)) {
        const nv = layThongTinTuForm();
        quanLy.themNhanVien(nv);
        hienThiDanhSach();
        resetForm();
        $("#myModal").modal("hide");
        alert("Thêm nhân viên thành công!");
    }
};

function xoaNhanVien(taiKhoan) {
    if (confirm("Bạn có chắc muốn xóa nhân viên này?")) {
        const result = quanLy.xoaNhanVien(taiKhoan);
        if (result) {
            hienThiDanhSach();
            alert("Xóa nhân viên thành công!");
        }
    }
}

function suaNhanVien(taiKhoan) {
    const nv = quanLy.timNhanVien(taiKhoan);
    if (nv) {
        document.getElementById("tknv").value = nv.taiKhoan;
        document.getElementById("tknv").disabled = true;
        document.getElementById("name").value = nv.hoTen;
        document.getElementById("email").value = nv.email;
        document.getElementById("password").value = nv.matKhau;
        document.getElementById("datepicker").value = nv.ngayLam;
        document.getElementById("luongCB").value = nv.luongCB;
        document.getElementById("chucvu").value = nv.chucVu;
        document.getElementById("gioLam").value = nv.gioLam;

        document.getElementById("btnThemNV").style.display = "none";
        document.getElementById("btnCapNhat").style.display = "inline-block";

        $("#myModal").modal("show");
    }
}

document.getElementById("btnCapNhat").onclick = function () {
    if (validateForm(true)) {
        const nv = layThongTinTuForm();
        quanLy.capNhatNhanVien(nv);
        hienThiDanhSach();
        resetForm();
        $("#myModal").modal("hide");

        document.getElementById("tknv").disabled = false;
        document.getElementById("btnThemNV").style.display = "inline-block";
        document.getElementById("btnCapNhat").style.display = "none";

        alert("Cập nhật nhân viên thành công!");
    }
};

document.getElementById("btnThem").onclick = function () {
    resetForm();
    document.getElementById("tknv").disabled = false;
    document.getElementById("btnThemNV").style.display = "inline-block";
    document.getElementById("btnCapNhat").style.display = "none";
};

document.getElementById("btnTimNV").onclick = function () {
    const tuKhoa = document.getElementById("searchName").value;

    if (tuKhoa.trim() === "") {
        hienThiDanhSach();
    } else {
        const ketQua = quanLy.timKiemTheoLoai(tuKhoa);
        hienThiDanhSach(ketQua);

        if (ketQua.length === 0) {
            alert("Không tìm thấy nhân viên nào!");
        }
    }
};

document.getElementById("searchName").addEventListener("keyup", function (e) {
    if (e.keyCode === 13) {
        document.getElementById("btnTimNV").click();
    }
});

document.getElementById("SapXepTang").onclick = function () {
    const dsSapXep = [...quanLy.danhSach].sort((a, b) =>
        a.taiKhoan.localeCompare(b.taiKhoan)
    );
    hienThiDanhSach(dsSapXep);
};

document.getElementById("SapXepGiam").onclick = function () {
    const dsSapXep = [...quanLy.danhSach].sort((a, b) =>
        b.taiKhoan.localeCompare(a.taiKhoan)
    );
    hienThiDanhSach(dsSapXep);
};
