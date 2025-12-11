function startSlideShow(imgSrc) {
    slideShowImage.src = `img/${imgSrc}`;
}

const slideShowImage = document.querySelector('.slide-show-image');
const imageSrcs = ['img41.jpg', 'img36.jpg', 'img45.JPG', 'img46.jpg', 'img47.jpg', 'img48.jpg'];
var startIndex = 0;

setInterval(() => {
    startSlideShow(imageSrcs[startIndex]);
    startIndex++;

    if (startIndex === imageSrcs.length) {
        startIndex = 0;
    }
}, 2000);