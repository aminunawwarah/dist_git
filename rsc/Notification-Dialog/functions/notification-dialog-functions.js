function createNotiticationDialog() {
    const pageBody = document.querySelector('body');
    const boxOverlay = document.createElement('div');
    const dialogContainer = document.createElement('div');
    const openInfo = document.createElement('span');
    const dialogTitle = document.createElement('p');
    const dialogBody = document.createElement('p');
    const closeDialogButton = document.createElement('button');

    closeDialogButton.innerText = 'Close';
    openInfo.innerText = 'Additional information';
    closeDialogButton.addEventListener('click', closeNotificationDialog);

    dialogContainer.setAttribute('class', 'notification-dialog-container');
    dialogTitle.setAttribute('class', 'notification-dialog-title');
    dialogBody.setAttribute('class', 'notification-dialog-body');
    closeDialogButton.setAttribute('class', 'notification-dialog-close-button');
    openInfo.setAttribute('class', 'additional-information');

    dialogContainer.appendChild(dialogTitle);
    dialogContainer.appendChild(dialogBody);
    dialogContainer.appendChild(openInfo);
    dialogContainer.appendChild(closeDialogButton);

    boxOverlay.setAttribute('class', 'notification-dialog-overlay');
    boxOverlay.appendChild(dialogContainer);
    pageBody.appendChild(boxOverlay);
}

function createAdditonalInformationDialog() {
    const additionalInformationContainer = document.createElement('div');
    const additionalInformationText = document.createElement('p');
    const closeAdditionalInformationButton = document.createElement('button');
    const informationOverlay = document.createElement('div');
    const pageBody = document.querySelector('body');

    informationOverlay.setAttribute('class', 'information-overlay');
    additionalInformationContainer.setAttribute('class', 'additional-information-container');
    additionalInformationText.setAttribute('class', 'additional-information-body');
    closeAdditionalInformationButton.setAttribute('class', 'close-additional-information');

    closeAdditionalInformationButton.innerText = 'Close';
    closeAdditionalInformationButton.addEventListener('click', closeAdditionalInformation);

    additionalInformationContainer.appendChild(additionalInformationText);
    additionalInformationContainer.appendChild(closeAdditionalInformationButton);
    informationOverlay.appendChild(additionalInformationContainer);
    pageBody.appendChild(informationOverlay);
}

function createConfirmationDialog() {
    const body = document.querySelector('body');
    const dialogOverlay = document.createElement('div');
    const dialogContainer = document.createElement('div');
    const dialogTitle = document.createElement('p');
    const dialogBody = document.createElement('p');
    

    dialogOverlay.setAttribute('class', 'confirmation-dialog-overlay');
    dialogContainer.setAttribute('class', 'cofirmation-dialog-container');
    dialogTitle.setAttribute('class', 'confirmation-dialog-title');
    dialogBody.setAttribute('class', 'confirmation-dialog-body');
    
    dialogContainer.appendChild(dialogTitle);
    dialogContainer.appendChild(dialogBody);

    dialogOverlay.appendChild(dialogContainer);
    body.appendChild(dialogOverlay);
}

function showNotificationDialog(title, body, info) {
    const infoText = document.querySelector('.additional-information');
    document.querySelector('.notification-dialog-title').innerText = title || 'Dialog';
    document.querySelector('.notification-dialog-body').innerText = body || '';
    document.querySelector('.notification-dialog-overlay').style.opacity = 1;
    document.querySelector('.notification-dialog-overlay').style.zIndex = 1;

    if (info) {
        infoText.style.display = 'inline';
        infoText.addEventListener('click', () => showAdditionalInformation(info));
    } else {
        infoText.style.display = 'none';
    }
}

function closeNotificationDialog() {
    document.querySelector('.notification-dialog-overlay').style.opacity = 0
    document.querySelector('.notification-dialog-overlay').style.zIndex = -1;
}

function showAdditionalInformation(text) {
    document.querySelector('.additional-information-body').innerText = text;
    document.querySelector('.information-overlay').style.opacity = 1;
    document.querySelector('.information-overlay').style.zIndex = 1;
}

function closeAdditionalInformation() {
    document.querySelector('.information-overlay').style.opacity = 0;
    document.querySelector('.information-overlay').style.zIndex = -1;
}

function showConfirmationDialog(title, body, func){
    const dialogButtons = document.createElement('div');
    const yesButton = document.createElement('button');
    const noButton = document.createElement('button');
    const dialogContainer = document.querySelector('.cofirmation-dialog-container');

    dialogButtons.setAttribute('class', 'dialog-buttons');
    yesButton.setAttribute('class', 'yes-button');
    noButton.setAttribute('class', 'no-button');

    yesButton.innerText = 'Yes';
    noButton.innerText = 'No';

    dialogButtons.appendChild(yesButton);
    dialogButtons.appendChild(noButton);
    dialogContainer.appendChild(dialogButtons);
    
    document.querySelector('.confirmation-dialog-title').innerText = title || 'Continue?';
    document.querySelector('.confirmation-dialog-body').innerText = body || 'Perform the operation?';
    document.querySelector('.confirmation-dialog-overlay').style.zIndex = 1;
    document.querySelector('.confirmation-dialog-overlay').style.opacity = 1;
    document.querySelector('.no-button').addEventListener('click', closeConfirmationDialog);
    
    if ((typeof func) === 'function') {
        document.querySelector('.yes-button').addEventListener('click', () => {
            closeConfirmationDialog();
            func();
        });
    }
}

function closeConfirmationDialog() {
    const dialogContainer = document.querySelector('.cofirmation-dialog-container');
    const dialogButtons = document.querySelector('.dialog-buttons');

    document.querySelector('.confirmation-dialog-overlay').style.opacity = 0;
    document.querySelector('.confirmation-dialog-overlay').style.zIndex = -1;
    dialogContainer.removeChild(dialogButtons);
}

createNotiticationDialog();
createAdditonalInformationDialog();
createConfirmationDialog();