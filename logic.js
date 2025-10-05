const  dialogRef = document.getElementById("dialog-open");
const  btnNext = document.getElementById("nextPic");
const  btnPrev = document.getElementById("prevPic");
const  picList = ["./img/pic1.jpg", "./img/pic2.jpg", "./img/pic3.jpg", "./img/pic4.jpg", "./img/pic5.jpg", "./img/pic6.jpg", "./img/pic7.jpg", "./img/pic8.jpg", "./img/pic9.jpg", "./img/pic10.jpg", "./img/pic11.jpg", "./img/pic12.jpg"];
let  currentIndex = 0;
const  img = document.getElementById("dialog-img");

function openDialog(params) {
    currentIndex = 0;
    img.src = picList[0];
    dialogRef.showModal();
}

function openDialog(params) {
    currentIndex = 0;
    img.src = picList[1];
    dialogRef.showModal();
}

function closeDialog(params) {
    dialogRef.close();
}