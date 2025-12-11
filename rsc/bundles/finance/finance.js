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

/******************************************************************************
 ******************************************************************************
 ******************Finance Controls********************************************
 ******************************************************************************
 *****************************************************************************/
 function makeSchoolFeesPayment() {
    const studentName = studentNameField.value;
    const parentName = studentParentNamefield.value;
    const paymentAmount = paymentAmountField.value;
    const paymentMode = paymentModeField.value;
    const paymentStatus = paymentStatusField.value;
    const paymentSession = paymentAcademicSessionField.value;
    const paymentTerm = paymentAcademicTermField.value;
    const date = schoolFeesPaymentField.value;

    if (!studentName || !parentName || !paymentAmount || !date) {
        showNotificationDialog('Cannot Proceed', 'Cannot proceed with empty fields.');
        return;
    }

    showPleaseWait();
    fetch('make_school_fees_payment', {
        body: JSON.stringify({ studentName, date, parentName, paymentAmount, paymentMode, paymentStatus, paymentSession, paymentTerm }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ done }) => {
        hidePleaseWait();

        if (!done) {
            showNotificationDialog('Payment Failed', 'The payment could not be made because either the parent or the student is not registered.');
        } else {
            showNotificationDialog('Payment Successful', 'The payment was successful.');
        }
    }).catch(err => showNotificationDialog('Error', `${err}`));
}

function makeOtherPayment() {
    const amount = transactionAmountField.value;
    const term = transactionAcademicTermField.value;
    const session = transactionAcademicSessionField.value;
    const mode = transactionModeField.value;
    const purpose = transactionPurposeField.value;
    const date = transactionDateField.value;

    if (!amount || !purpose || !date) {
        showNotificationDialog('Empty Fields', 'Cannot proceed with empty fields.');
        return;
    }

    showPleaseWait();
    fetch('submit_transaction', {
        body: JSON.stringify({ amount, term, session, mode, purpose, date }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ done }) => {
        hidePleaseWait();

        if (!done) {
            showNotificationDialog('Transaction Failed', 'Unable to make the transaction.');
        } else {
            showNotificationDialog('Transaction Successful', 'The transaction was successful.');
        }
    }).catch(err => showNotificationDialog('Error', `${err}`));
}

function fetchRecord(func, session, term, type) {
    showPleaseWait();
    fetch('fetch_transaction', {
        body: JSON.stringify({ session, term, type }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST'
    }).then(res => res.json()).then(({ exists, record }) => {
        hidePleaseWait();

        if (!exists) {
            showNotificationDialog('Record Unavailable', 'The record you requested is not available.');
        } else {
            func(record);
        }
    });
}

function showRecord(record) {
    const recordTable = document.querySelector('.transaction-table');
    const schoolFeesTable = document.querySelector('.school-fees-table');
    const schoolFessContainer = document.querySelector('.school-fees-details');
    const recordContainer = document.querySelector('.transaction-details');
    const downloadRecordButton = document.querySelector('.download-records');

    if (record.length < 1) {
        schoolFessContainer.style.display = 'none';
        recordContainer.style.display = 'none';
        showNotificationDialog('Record Unavailable', 'The record you requested is unavailable.');
        return;
    }

    if (record.every(rec => rec.purpose === 'School Fees Payment')) {
        document.querySelector('.school-fees-details .form-title').innerText = `School Fees Record for ${record[0].term} ${record[0].session} Academic Session`;
        recordContainer.style.display = 'none';
        schoolFessContainer.style.display = 'flex';
        schoolFeesTable.innerHTML = record.map(rec => {
            return `
                <tr>
                    <td>${rec.date}</td>
                    <td>${rec.amount.toLocaleString()}</td>
                    <td>${rec.mode}</td>
                    <td>${rec.parentName.toUpperCase()}</td>
                </tr>`
        }).join('');
    } else {
        document.querySelector('.transaction-details .form-title').innerText = `Record for ${record[0].term} ${record[0].session} Academic Session`;
        schoolFessContainer.style.display = 'none';
        recordContainer.style.display = 'flex';
        recordTable.innerHTML = record.map(rec => {
            return `
                <tr>
                    <td>${rec.date}</td>
                    <td>${rec.amount.toLocaleString()}</td>
                    <td>${rec.mode}</td>
                    <td>${rec.purpose}</td>
                </tr>`
        }).join('');

        downloadRecordButton.addEventListener('click', () => {
            downloadRecord(record);
        });
    }

}

function downloadRecord(record) {
    var file = new jsPDF();
    var { rows, totalExpenses, totalSchoolFees } = createReceiptTable(record);

    file.addImage(transparentLogoURI, 10, 10, 50, 40);
    file.addImage(schoolAddressURI, 60, 10, 130, 40);
    file.setFont('Nunito-Bold');
    file.setFontSize(17);
    file.text(`Transaction Record for ${record[0].term} ${record[0].session} Academic Session`, 16, 60);
    file.setFontSize(14);
    file.setFont('Nunito-Regular');
    file.text('Downloaded on:', 10, 80);
    file.setFont('Nunito-Bold');
    file.text(`${new Date().toDateString()}`, 90, 80);
    file.setFont('Nunito-Regular');
    file.text('Total amount of school fees paid:', 10, 90);
    file.setFont('Nunito-Bold');
    file.text(`N${totalSchoolFees.toLocaleString()}`, 90, 90);
    file.setFont('Nunito-Regular');
    file.text('Total amount spent for expenses:', 10, 100);
    file.setFont('Nunito-Bold');
    file.text(`N${totalExpenses.toLocaleString()}`, 90, 100);
    file.setFont('Poppins-Regular');
    file.autoTable({
        head: [['Amount', 'Session', 'Term', 'Mode', 'Date', 'Purpose']],
        body: rows,
        startY: 110,
        styles: {
            font: 'Poppins-Regular',
            fontSize: 12
        },
        headStyles: {
            fillColor: [54, 9, 85],
            halign: 'center'
        },
        columnStyles: {
            0: {
                halign: 'left'
            },
            1: {
                halign: 'left'
            },
            2: {
                halign: 'left'
            },
            3: {
                halign: 'left'
            },
            4: {
                halign: 'left'
            }
        }
    });

    file.save(`${record[0].term} Record for ${record[0].session} Session.pdf`);
}

function createReceiptTable(record) {
    var rows = [];
    var totalExpenses = 0;
    var totalSchoolFees = 0;

    for (var i = 0; i < record.length; i++) {
        rows[i] = [record[i].amount.toLocaleString(), record[i].session, record[i].term, record[i].mode, record[i].date, record[i].purpose];
        if (record[i].purpose === 'School Fees Payment') {
            totalSchoolFees += record[i].amount;
        } else {
            totalExpenses += record[i].amount;
        }
    }

    return { rows, totalExpenses, totalSchoolFees };
}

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

function showRemovalRecords(data) {
    document.querySelector('.records').style.display = 'flex';

    if (data.length < 1) {
        document.querySelector('.records .record-removal-section-title').innerText = 'Record Unavailable';
        document.querySelector('.record-data').innerHTML = '';
        return;
    }

    document.querySelector('.records .record-removal-section-title').innerText = `Record for ${data[0].term} ${data[0].session} Academic Session`;
    document.querySelector('.record-data').innerHTML = data.map(record => {
        return `
        <div>
            <p class="description-text">Amount: <span class="record-amount description-text">${record.amount.toLocaleString()}</span></p>
            <p class="description-text">Date: <span class="record-date description-text">${record.date}</span></p>
            <p class="description-text">Purpose: <span class="record-purpose description-text">${record.purpose}</span></p>
            <p class="description-text">Mode: <span class="record-mode description-text">${record.mode}<span></p>
            ${
                (record.purpose === 'School Fees Payment') ?
                '<p class="description-text">Parent name: ' + record.parentName.toUpperCase() + '</p>' +
                '<p class="description-text">Student name: ' + record.studentName.toUpperCase() + '</p>' : ''
            }
            <button class="delete-record-button">Delete Record</button>
        </div>
        `;
    }).join('');

    const deletionButtons = document.querySelectorAll('.delete-record-button');

    deletionButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            showConfirmationDialog('Delete Record?', 'Are you sure you want to delete this record?', () => {
                deleteRecord(data[index]);
            });
        });
    });
}

function deleteRecord(data) {
    showPleaseWait();
    fetch('remove_transaction', {
        body: JSON.stringify(data),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ deleted }) => {
        hidePleaseWait();

        if (!deleted) {
            showNotificationDialog('Deletion Failed', 'The record is not available.');
        } else {
            showNotificationDialog('Deletion Successful', 'The record has been deleted successfully.');
        }
    }).catch(err => console.error(err));
}

function fetchSchoolFees() {
    const term = fetchSchoolFeesTerm.value;
    const session = fetchSchoolFeesSession.value;

    fetch('fetch_school_fees_information', {
        body: JSON.stringify({ term, session }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ exists, record }) => {
        hidePleaseWait();
         
        if (!exists) {
            showNotificationDialog('Record Unavailable', 'The record you requested is unavailable.');
            document.querySelector('.school-fees-information').style.display = 'none';
        } else {
            document.querySelector('.school-fees-information').style.display = 'block';
            document.querySelector('.school-fees-information-table').innerHTML = record.map(rec => {
                return `
                <tr>
                    <td style="text-transform: capitalize;">${rec.studentName}</td>
                    <td style="text-transform: capitalize;">${rec.parentName}</td>
                    <td>${rec.amount.toLocaleString()}</td>
                </tr>`
            }).join('');
        }
    }).catch(err => console.error(err));
}

//School fees
const studentNameField = document.getElementById('student-payment-name');
const studentParentNamefield = document.getElementById('student-parent-name');
const paymentAmountField = document.getElementById('payment-amount');
const schoolFeesPaymentField = document.getElementById('school-fees-payment-date-field');
const paymentModeField = document.getElementById('payment-mode');
const paymentStatusField = document.getElementById('payment-status');
const paymentAcademicSessionField = document.getElementById('payment-academic-session');
const paymentAcademicTermField = document.getElementById('payment-academic-term');
const schoolFeesPaymentButton = document.querySelector('.make-school-fees-payment');
//Transaction
const transactionAcademicSessionField = document.getElementById('transaction-academic-session');
const transactionAcademicTermField = document.getElementById('transaction-academic-term');
const transactionModeField = document.getElementById('transaction-mode');
const transactionAmountField = document.getElementById('transaction-amount');
const transactionPurposeField = document.getElementById('transaction-purpose');
const transactionDateField = document.getElementById('transaction-date');
const submitTransactionButton = document.querySelector('.submit-transaction');
//Fetch record
const fetchAcademicSessionField = document.getElementById('fetch-academic-session');
const fetchAcademicTermField = document.getElementById('fetch-term-session');
const fetchRecordTypeField = document.getElementById('fetch-type');
const fetchRecordButton = document.querySelector('.fetch-transaction-button');
//Submission
const questionsForm = document.getElementById('questions-form');
const questionsField = document.getElementById('questions-field');
//Record removal
const removalAcademicTermField = document.getElementById('fetch-removal-term');
const removalAcademicSessionField = document.getElementById('fetch-removal-session');
const removalFetchButton = document.querySelector('.removal-fetch-button');
const recordRemovalTypeField = document.getElementById('record-removal-type');
//School fees fetch
const fetchSchoolFeesTerm = document.getElementById('school-fees-fetch-term');
const fetchSchoolFeesSession = document.getElementById('school-fees-fetch-session');
const fetchSchoolFeesButton = document.querySelector('.fetch-school-fees-button');

questionsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    uploadQuestions();
});

schoolFeesPaymentButton.addEventListener('click', () => {
    showConfirmationDialog('Submit Payment?', 'Are you sure all information are correct and you want to submit the payment?', makeSchoolFeesPayment);
});

submitTransactionButton.addEventListener('click', () => {
    showConfirmationDialog('Submit Transaction?', 'Are you sure all information are correct and you want to submit the record?', makeOtherPayment);
});

fetchRecordButton.addEventListener('click', () => {
    const session = fetchAcademicSessionField.value;
    const term = fetchAcademicTermField.value;
    const type = fetchRecordTypeField.value;

    fetchRecord(showRecord, session, term, type);
});

removalFetchButton.addEventListener('click', () => {
    const session = removalAcademicSessionField.value;
    const term = removalAcademicTermField.value;
    const type = recordRemovalTypeField.value;

    fetchRecord(showRemovalRecords, session, term, type);
});

fetchSchoolFeesButton.addEventListener('click', fetchSchoolFees);