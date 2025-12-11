function validateFileExtension(fileName) {
    var indexOfDot = fileName.indexOf('.');
    var fileExtension = '';

    for (var i = 0, loopingLength = (fileName.length) - indexOfDot; i < loopingLength; i++, indexOfDot++) {
        fileExtension += fileName[indexOfDot];
    }

    return ((fileExtension === '.pdf') || (fileExtension === '.doc') || (fileExtension === '.docx'));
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

function uploadProject() {
    const projectFile = document.getElementById('project-field').files[0];

    if (!projectFile) {
        showNotificationDialog('No File', 'No file was selected. Select the project file and try again.');
        return;
    }

    const isValid = validateFileExtension(projectFile.name);

    if (!isValid) {
        showNotificationDialog('Unsupported Format', 'The file format is unsupported.');
        return;
    }
    
    const formData = new FormData();

    formData.append('file', projectFile);
    fetch('project_upload', {
        body: formData,
        method: 'POST',
    }).then(res => res.json()).then(({ uploaded }) => {
        hidePleaseWait();
        if (!uploaded) {
            showNotificationDialog('Upload Failed', 'The file was not uploaded because it has already been uploaded.');
        } else {
            showNotificationDialog('Upload Successful', 'The file has been uploaded successfully.');
        }
    });
}

function uploadStaffCalendar() {
    const calendarFile = document.getElementById('staff-calendar-field').files[0];

    if (!calendarFile) {
        showNotificationDialog('No File', 'No file was selected.');
        return;
    }

    const isValid = validateFileExtension(calendarFile.name);

    if (!isValid) {
        const reason = 'The calendar file extension must be .pdf.';
        showNotificationDialog('Invalid File', 'The file extension is invalid.', reason);
        return;
    }

    const formData = new FormData();

    formData.append('file', calendarFile);
    showPleaseWait();
    fetch('upload_staff_calendar', {
        body: formData,
        method: 'POST'
    }).then(res => res.json()).then(({ uploaded }) => {
        hidePleaseWait();

        if (!uploaded) {
            const reason = 'The staff calendar name must be staff_calendar.pdf.';
            showNotificationDialog('Upload Failed', 'The file was not uploaded.', reason);
        } else {
            showNotificationDialog('Upload Successful', 'The calendar was uploaded successfully.');
        }
    }).catch(err => console.error(err));
}

function uploadGeneralCalendar() {
    const calendarFile = document.getElementById('general-calendar-field').files[0];

    if (!calendarFile) {
        showNotificationDialog('No File', 'No file was selected.');
        return;
    }

    const isValid = validateFileExtension(calendarFile.name);

    if (!isValid) {
        const reason = 'The calendar file extension must be .pdf.';
        showNotificationDialog('Invalid File', 'The file extension is invalid.', reason);
        return;
    }

    const formData = new FormData();

    formData.append('file', calendarFile);
    showPleaseWait();
    fetch('upload_calendar', {
        body: formData,
        method: 'POST'
    }).then(res => res.json()).then(({ uploaded }) => {
        hidePleaseWait();
        
        if (!uploaded) {
            const reason = 'The general calendar name must be general_calendar.pdf.';
            showNotificationDialog('Upload Failed', 'The file was not uploaded.', reason);
        } else {
            showNotificationDialog('Upload Successful', 'The calendar was uploaded successfully.');
        }
    }).catch(err => console.error(err));
}

function uploadSchoolFeesBreakdown() {
    const file = schoolFessBreakdownFile.files[0];
    const formData = new FormData();

    if (!file) {
        showNotificationDialog('No File', 'Please choose a file to upload.');
        return;
    }

    if (file.name !== 'school_fees.pdf') {
        showNotificationDialog('Invalid File', 'The file name must be exactly school_fees.pdf.');
        return;
    }

    formData.append('file', file);
    showPleaseWait();
    fetch('upload_school_fees_breakdown', {
        body: formData,
        method: 'POST'
    }).then(res => res.json()).then(({ uploaded }) => {
        hidePleaseWait();

        if (uploaded) {
            showNotificationDialog('Upload Successful', 'The breakdown has been uploaded successfully.');
        }
    }).catch(err => console.error(err));
}

const generalCalendarForm = document.getElementById('general-calendar-form');
const staffCalendarForm = document.getElementById('staff-calendar-form');
const questionsForm = document.getElementById('questions-form');
const questionsField = document.getElementById('questions-field');
const schoolFeesBreakdownForm = document.getElementById('school-fees-breakdown-form');
const schoolFessBreakdownFile = document.getElementById('school-fees-breakdown-file');
const projectUploadForm = document.getElementById('project-form');

questionsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    uploadQuestions();
});

generalCalendarForm.addEventListener('submit', (e) => {
    e.preventDefault();
    uploadGeneralCalendar();
});

staffCalendarForm.addEventListener('submit', (e) => {
    e.preventDefault();
    uploadStaffCalendar();
});

schoolFeesBreakdownForm.addEventListener('submit', (e) => {
    e.preventDefault();
    uploadSchoolFeesBreakdown();
});

try {
    projectUploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        uploadProject();
    });

} catch(e) {}