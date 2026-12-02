let images = [
    "https://picsum.photos/id/1015/600/400",
    "https://picsum.photos/id/1018/600/400",
    "https://picsum.photos/id/1025/600/400",
    "https://picsum.photos/id/1035/600/400"
];

let currentIndex = 0;

let galleryImage = document.getElementById("galleryImage");
let imageNumber = document.getElementById("imageNumber");

// Display image
function showImage() {
    galleryImage.src = images[currentIndex];

    imageNumber.innerText =
        "Image " + (currentIndex + 1) + " of " + images.length;
}

// Next button
function nextImage() {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage();
}

// Previous button
function previousImage() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();
}

// Display first image
showImage();