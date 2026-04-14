let btn = document.getElementById("Btn");
btn.addEventListener("click", function () {

    let tk = document.getElementById("taikhoan").value;
    let mk = document.getElementById("matkhau").value;
    if (tk == "Admin") {
        if (mk == "TheMaster") {
            document.write("Welcome");
        }
        else if (mk == null) {
            alert("Canceled");
        }
        else {
            alert("Wrong password");
        }
    }
    else if (tk == null) {
        alert("Canceled");
    }
    else {
        alert("I don't know you");
    }
})