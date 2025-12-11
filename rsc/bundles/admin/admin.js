/******************************************************************************
 ******************************************************************************
 *****************Dashboard Control********************************************
 ******************************************************************************
 *****************************************************************************/
 function showSideMenu() {
    sideMenu.style.opacity = 1;
    sideMenu.style.zIndex = 1;
    closeMenuIcon.style.visibility = 'visible';
}

function hideSideMenu() {
    sideMenu.style.opacity = 0;
    sideMenu.style.zIndex = -1;
    closeMenuIcon.style.visibility = 'hidden';
}

function showDetailBox(boxIndex) {
    detailBoxes.forEach(box => box.style.display = 'none');
    detailBoxes[boxIndex].style.display = 'block';
    sideHeading.style.display = 'none';
}

function hideDetailBox(boxIndex) {
    detailBoxes[boxIndex].style.display = 'none';
    sideHeading.style.display = 'block';
}

const detailBoxes = document.querySelectorAll('.detail-box');
const closeDetailBoxIcons = document.querySelectorAll('.close-detail-box');
const menuIcon = document.querySelector('.menu-icon');
const closeMenuIcon = document.querySelector('.close-side-options');
const sideMenu = document.querySelector('.left-side-content');
const menuOptions = document.querySelectorAll('.left-option');
const sideHeading = document.querySelector('.side-heading');

menuIcon.addEventListener('click', showSideMenu);
closeMenuIcon.addEventListener('click', hideSideMenu);
menuOptions.forEach((option, index) => {
    option.addEventListener('click', () => {
        showDetailBox(index);
        hideSideMenu();
    });
});

closeDetailBoxIcons.forEach((icon, index) => {
    icon.addEventListener('click', () => {
        hideDetailBox(index);
    });
});

function uploadProjects() {
    if (!projectsField.files[0]) {
        showNotificationDialog('File Empty', 'No file was chosen.');
        return;
    }

    const formData = new FormData();
    const projectFile = projectsField.files[0];
    const fileType = fileTypeField.value;

    formData.append('file', projectFile);
    formData.append('file-type', fileType);

    showPleaseWait();
    fetch('upload_projects', {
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

function deleteAllFiles() {
    showPleaseWait();

    fetch('delete_all_files', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ deleted }) => {
        hidePleaseWait();

        if (deleted) {
            showNotificationDialog('Deletion Successful', 'All the files are deleted.');
        } else {
            showNotificationDialog('No Deletion', 'The directory is already empty.');
        }
    }).catch(err => console.error(err));
}

function updateUserPassword() {
    const username = updateUsernameField.value;
    const password = updatePasswordField.value;

    if ((!username) || (!password)) {
        showNotificationDialog('Empty Fields', 'Cannot proceed with empty fields.');
        return;
    }

    showPleaseWait();
    fetch('update_user_password', {
        body: JSON.stringify({ username, password }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ updated }) => {
        hidePleaseWait();

        if (updated) {
            showNotificationDialog('Updated', 'The password was updated successfully.');
        } else {
            showNotificationDialog('Update Failed', 'The user does not exists.');
        }
    }).catch(err => console.error(err));
}

function updateAdmissionStatus() {
    const status = admissionStatusField.value;
    const closingDate = closingDateField.value;

    if (!closingDate) {
        showNotificationDialog('Date Missing', 'Provide the date.');
        return
    }

    showPleaseWait();
    fetch('change_admission_status', {
        body: JSON.stringify({ status, closingDate }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST'
    }).then(() => {
        hidePleaseWait();
        showNotificationDialog('Status Updated', 'The admission status has been updated.');
    }).catch(err => console.error(err));
}

function changeResultAccess() {
    showPleaseWait();
    fetch('change_result_access', {
        method: 'POST'
    }).then(() => {
        hidePleaseWait();
        showNotificationDialog('Done', 'Access changed.');
    }).catch(err => console.error(err));
}
function downloadDatabase() {
    showPleaseWait();
    fetch('download_database',{
        method: 'POST'
    }).then(res => res.json()).then(({ created, link }) => {
        hidePleaseWait();

        if (!created) {
            showNotificationDialog('Dowload Failed', 'Could not download the database files.');
        } else {
            const downloadlLink = document.createElement('a');

            downloadlLink.href = link;
            downloadlLink.click();
        }
    }).catch(err => console.error(err));
}

function deleteReceipts() {
  showPleaseWait();
  fetch('delete_receipts', {
    method: 'POST',
  }).then(() => {
    hidePleaseWait();
    showNotificationDialog('Deletion Successful', 'All receipts have been deleted successfully.');
  }).catch(err => console.error(err));
}

const projectsForm = document.getElementById('projects-form');
const projectsField = document.getElementById('projects-field');
const fileTypeField = document.getElementById('file-type');
const deleteFileField = document.getElementById('delete-filename-field');
const deleteFileType = document.getElementById('delete-file-type');
const deleteFileButton = document.querySelector('.delete-file-button');
const deleteAllFilesButton = document.querySelector('.delete-all-files');
const admissionStatusField = document.getElementById('admission-status-field');
const closingDateField = document.getElementById('admission-closing-date');
const schoolFeesResetButton = document.querySelector('.school-fees-reset-permission-button');
const updateAdmissionStatusButton = document.querySelector('.update-admission-status');
const downloadDatabaseButton = document.querySelector('.download-database-button');
const changeResultAccessButton = document.querySelector('.results-access-permission');
const deleteReceiptsButton = document.querySelector('.delete-receipt-button');

projectsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    uploadProjects();
});

deleteAllFilesButton.addEventListener('click', () => {
    showConfirmationDialog('Delete Files?', 'Are you sure you want to delete all files?', deleteAllFiles);
});

downloadDatabaseButton.addEventListener('click', downloadDatabase);
updateAdmissionStatusButton.addEventListener('click', updateAdmissionStatus);
changeResultAccessButton.addEventListener('click', changeResultAccess);
deleteReceiptsButton.addEventListener('click', deleteReceipts);