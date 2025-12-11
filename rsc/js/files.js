function validateFileExtension(fileName) {
    var indexOfDot = fileName.indexOf('.');
    var fileExtension = '';

    for (var i = 0, loopingLength = (fileName.length) - indexOfDot; i < loopingLength; i++, indexOfDot++) {
        fileExtension += fileName[indexOfDot];
    }

    return ((fileExtension === '.pdf') || (fileExtension === '.doc') || (fileExtension === '.docx'));
}

function replaceSpaces(fileName) {
    var newFileName = '';

    for (var i = 0; i < fileName.length; i++) {
        if (fileName[i] === ' ') {
            newFileName += '_';
        } else {
            newFileName += fileName[i];
        }
    }

    return newFileName;
}

function uploadQuestions() {
    if (!questionsField.files[0]) {
        showNotificationDialog('File Empty', 'No file was chosen.');
        return;
    }

    const formData = new FormData();
    const questionFile = questionsField.files[0];
    const info = 'The file is not in the supported format. Only files with the extension of .pdf, .doc, or .docx are supported. Make sure the file you\'re to trying to upload is having the correct file extension.';
    const isValidExtension = validateFileExtension(questionFile.name);

    if (!isValidExtension) {
        showNotificationDialog('Unsupported Format', 'The file format is unsupported.', info);
        return;
    }

    formData.append('file', questionFile);

    showPleaseWait();
    fetch('upload_questions', {
        body: formData,
        method: 'POST'
    }).then(res => res.json()).then(({ uploaded }) => {
        hidePleaseWait();
        
        if (uploaded) {
            showNotificationDialog('Upload Successful', 'The upload was successful.');
        } else {
            showNotificationDialog('Upload Unsuccessful', 'The upload was not successful.');
        }
    }).catch(err => console.error(err));
}

const questionsForm = document.getElementById('questions-form');
const questionsField = document.getElementById('questions-field');

questionsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    uploadQuestions();
});