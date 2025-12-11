function startSlideShow(imgSrc) {
    slideShowImage.src = `img/${imgSrc}`;
}

const slideShowImage = document.querySelector('.slide-show-image');
const imageSrcs = ['img01.JPG', 'img27.JPG', 'img28.jpg', 'img29.JPG', 'img26.jpg', 'img14.JPG'];
var startIndex = 0;

setInterval(() => {
    startSlideShow(imageSrcs[startIndex]);
    startIndex++;

    if (startIndex === imageSrcs.length) {
        startIndex = 0;
    }
}, 2000);