function showPleaseWait() {
    pleaseWaitOverlay.style.opacity = 1;
    pleaseWaitOverlay.style.zIndex = 2;
}

function hidePleaseWait() {
    pleaseWaitOverlay.style.opacity = 0;
    pleaseWaitOverlay.style.zIndex = -1;
}

const pleaseWaitOverlay = document.querySelector('.please-wait-overlay');