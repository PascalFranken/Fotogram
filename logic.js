const  picList = [
    {src: "./img/Branch.jpg", title:"Branch", alt:"Frozen fir branch in winter"},
    {src: "./img/Flow.jpg", title:"Flow", alt:"River in a deep rocky gorge", id:"Flow"},
    {src: "./img/Flower.jpg", title:"Flower", alt:"Yellow flower in a meadow", id:"Flower"},
    {src: "./img/Flower_2.jpg", title:"Flower_2", alt:"Red flowers", id:"Flower_2"},
    {src: "./img/Flower_3.jpg", title:"Flower_3", alt:"Yellow flowers", id:"Flower_3"},
    {src: "./img/Pine_Cones.jpg", title:"Pine_Cones", alt:"test", id:"Pine_Cones"},
    {src: "./img/Pumpkin.jpg", title:"Pumpkin", alt:"test", id:"Pumpkin"},
    {src: "./img/Wheat.jpg", title:"Wheat", alt:"test", id:"Wheat"},
    {src: "./img/Wood.jpg", title:"Wood", alt:"test", id:"Wood"},
    {src: "./img/Cat.jpg", title:"Cat", alt:"test", id:"cat"},
]

let currentIndex = 0;
const dialog = document.getElementById("dialog-open");


function headline() {
    const  h1 = document.getElementById('headlinetext');
    h1.innerHTML = "Your personal photo album";
    return `<h1>Your personal photo album</h1>`;
    
}
headline();


function addpicture() {
    const myGallery = document.getElementById("myGallery");

    for(let i = 0; i < picList.length; i++){
        myGallery.innerHTML += getImagesHTML(picList[i],i);
    }
}

function getImagesHTML(img, index) {
    return `
    <img class="myGalleryDesign" 
    src="${img.src}" 
    onclick="openDialog('${index}')"
    title:"branch">`;
}

function openDialog(index) {
    currentIndex = index;
    const dialog = document.getElementById("dialog-open");
    const dialogImage = document.getElementById("dialog-img");
    const dialogTitle = dialog.querySelector(".font")
    dialogImage.src = picList[index].src;
    dialogTitle.textContent = picList[index].title;
    dialog.showModal();
}

function closeDialog() {
    const dialog = document.getElementById("dialog-open");
    dialog.close()
}

function prevPic() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = picList.length - 1; // gehe zum letzten Bild
    }
    updateDialogImage();
}

function nextPic() {
    currentIndex++;
    if (currentIndex >= picList.length) {
        currentIndex = 0; // gehe zurück zum ersten Bild
    }
    updateDialogImage();
}

function updateDialogImage() {
    const dialogImage = document.getElementById("dialog-img");
    const dialogTitle = document.querySelector(".dialog-header .font");
    const img = picList[currentIndex];
    const counter = document.getElementById("counter");

    dialogImage.src = img.src;
    dialogTitle.textContent = img.title;
    counter.textContent = `${currentIndex + 1} / ${picList.length}`;
}