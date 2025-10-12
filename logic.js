const  picList = [
    {src: "./img/Branch.jpg", url: ("https://cdn.pixabay.com/photo/2025/09/02/10/27/fir-9811227_1280.jpg"), title:"Branch", alt:"Frozen fir branch in winter"},
    {src: "./img/Flow.jpg", url: ("https://cdn.pixabay.com/photo/2025/08/09/22/05/canyon-9765223_1280.jpg"), title:"Flow", alt:"River in a deep rocky gorge"},
    {src: "./img/Flower.jpg", url: ("https://cdn.pixabay.com/photo/2020/05/05/18/33/flower-5134415_1280.jpg"), title:"Flower", alt:"Yellow flower with water drops on the petals"},
    {src: "./img/Flower_2.jpg", url: ("https://cdn.pixabay.com/photo/2025/06/17/15/59/gerbera-9665515_1280.jpg"), title:"Flower_2", alt:"Close-up of red flower petals with fine details"},
    {src: "./img/Flower_3.jpg", url: ("https://cdn.pixabay.com/photo/2025/07/24/04/44/tulip-9731873_1280.jpg"), title:"Flower_3", alt:"Close-up of yellow tulips in a field"},
    {src: "./img/Pinecones.jpg", url: ("https://cdn.pixabay.com/photo/2025/09/25/17/56/pine-cones-9855502_1280.jpg"), title:"Pinecones", alt:"A close-up of a pine cone is the central focus"},
    {src: "./img/Pumpkin.jpg", url: ("https://cdn.pixabay.com/photo/2025/09/12/18/36/pumpkin-9830952_1280.jpg"), title:"Pumpkin", alt:"A variety of colorful gourds are piled together in this image"},
    {src: "./img/Wheat.jpg", url: ("https://cdn.pixabay.com/photo/2025/06/05/08/03/barley-9642413_1280.jpg"), title:"Wheat", alt:"Spikes of wheat are captured in a close-up, black-and-white photo"},
    {src: "./img/Wood.jpg", url: ("https://cdn.pixabay.com/photo/2025/09/11/10/15/by-9827953_1280.jpg"), title:"Wood", alt:"Stack of cut firewood logs with visible bark and wood grain, arranged horizontally"},
    {src: "./img/Cat.jpg", url: ("https://cdn.pixabay.com/photo/2025/02/21/10/33/cat-9421720_1280.jpg"), title:"Cat", alt:"Close-up of a gray cat with yellow and green eyes looking downward against a dark background"},
]

let currentIndex = 0;
const dialog = document.getElementById("dialog");


function headline() {
    const  h1 = document.getElementById('headlinetext');
    h1.innerHTML = "Your personal photo album";
    return `<h1>Your personal photo album</h1>`;
    
}
headline();

function addpicture() {
    const myGallery = document.getElementById("myGallery");

    for(let i = 0; i < picList.length; i++){
        myGallery.innerHTML += getImagesHTML(picList[i],i,);
    }
}

function getImagesHTML(img, index,) {
    return `
    <button onclick="openDialog(${index})" type="button">
    <img class="myGalleryDesign" 
    src="${img.src}" 
    alt="${img.alt}"
    onclick="openDialog(${index})">
    </button>`;
}

function openDialog(index) {
    currentIndex = index;
    const dialog = document.getElementById("dialog");
    const dialogImage = document.getElementById("dialog-img");
    const dialogTitle = dialog.querySelector(".font")
    dialogImage.src = picList[index].src;
    dialogTitle.textContent = picList[index].title;
    updateDialogInfo();
    dialog.showModal();
}

function closeDialog() {
    const dialog = document.getElementById("dialog");
    
    dialog.close()
}
function prevPic() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = picList.length - 1;
    }
    updateDialogInfo();
}

function nextPic() {
    currentIndex++;
    if (currentIndex >= picList.length) {
        currentIndex = 0;
    }
    updateDialogInfo();
}

function updateDialogInfo() {
    const dialogImage = document.getElementById("dialog-img");
    const dialogTitle = document.querySelector(".dialog-header .font");
    const img = picList[currentIndex];
    const counter = document.getElementById("counter");

    dialogImage.src = img.src;
    dialogTitle.textContent = img.title;
    counter.textContent = `${currentIndex + 1} / ${picList.length}`;
}

function bubblingProtection(event){
    event.stopPropagation();
}




