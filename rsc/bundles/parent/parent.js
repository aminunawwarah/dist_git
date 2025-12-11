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
 *************************View Test********************************************
 ******************************************************************************
 *****************************************************************************/
 function getAssessmentInformation() {
    const studentName = document.getElementById('view-assessment-student-name').value;
    const assessmentTerm = document.getElementById('view-test-assessment-term').value;
    const assessmentSession = document.getElementById('view-test-assessment-session').value;
    const assessmentType = document.getElementById('view-test-assessment-type').value;

    showPleaseWait();
    fetch('view_assessment', {
        body: JSON.stringify({ studentName, assessmentTerm, assessmentSession, assessmentType }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ assessmentInformation }) => {
        hidePleaseWait();
        if (!assessmentInformation) {
            showNotificationDialog('Test Unavailable', 'The test information you\'re to trying to find is unavailable.');
            viewTestArea.style.display = 'none';
        } else {
            displayAssessmentData(assessmentInformation);
            viewTestArea.style.display = 'flex';
        }
    });
}

function displayAssessmentData(assessmentInformation) {
    const studentNameText = document.querySelector('.view-test-student-name-text');
    const testTypeText = document.querySelector('.view-test-type-text');
    const academicSessionText = document.querySelector('.view-test-academic-session');
    const academicTermText = document.querySelector('.view-test-academic-term');
    const totalScoreText = document.querySelector('.view-test-total-score-text');
    const projectTitleText = document.querySelector('.view-test-project-title-text');
    const projectScoreText = document.querySelector('.view-test-project-score-text');

    studentNameText.innerText = assessmentInformation.studentName;
    testTypeText.innerText = assessmentInformation.assessmentType;
    academicSessionText.innerText = assessmentInformation.academicSession;
    academicTermText.innerText = assessmentInformation.academicTerm;
    totalScoreText.innerText = assessmentInformation.total;
    projectTitleText.innerText = assessmentInformation.projectTitle;
    projectScoreText.innerText = assessmentInformation.projectScore;

    viewTestTable.innerHTML = assessmentInformation.assessments.map(test => {
        return (`
            <tr>
                <td>${test.subject}</td>
                <td class="center">${test.score}</td>
                <td class="center"><span class="center ${test.score >= 10 ? "good" : "poor"}">${test.score >= 10 ? "Good" : "Poor"}</span></td>
            </tr>    
        `)
    }).join('');

    viewTestBoxes.innerHTML = assessmentInformation.assessments.map(test => {
        return (`
            <div class="view-test-box">
                <p class="description-text test-box-title">${test.subject}</p>
                <p class="description-text">Subject title: <b class="description-text">${test.subject}</b></p>
                <p class="description-text">Score obtained:<b class="description-text"> ${test.score}</b></p>
                <p class="description-text">Comment: <b class="description-text">${test.score >= 10 ? "Good" : "Poor"}</b></p>
            </div>    
        `)
    }).join('');

    information = assessmentInformation;
}

const obtainTestButton = document.getElementById('obtain-assessment-information-button');
const downloadTestButton = document.getElementById('download-test');
const viewTestArea = document.querySelector('.view-test-area');
const viewTestTable = document.querySelector('.view-test-table-body');
const viewTestBoxes = document.querySelector('.view-test-boxes');
var information;

try {
    obtainTestButton.addEventListener('click', getAssessmentInformation);
    downloadTestButton.addEventListener('click', () => downloadAssessment(information));
} catch (e) {}

/******************************************************************************
 ******************************************************************************
 *********************Download Test********************************************
 ******************************************************************************
 *****************************************************************************/
 function downloadAssessment({ academicSession, academicTerm, assessmentType, projectScore, projectTitle, studentName, assessments }) {
    var file = new jsPDF();
    file.addImage(transparentLogoURI, 10, 10, 38, 30);
    file.addImage(schoolAddressURI, 60, 10, 100, 30);
    file.setTextColor(9, 10, 94);
    file.setFont('Quardratic');
    file.setFontSize(16);
    file.text('Student Assessment Result', 75, 50);
    file.setFontSize(15);
    file.text('Basic Information', 10, 55);
    file.setTextColor(0, 0, 0);
    file.setFont('PoppinsB');
    file.setFontSize(13);
    file.line(10, 57, 200, 57);
    file.setFillColor(217, 217, 231);
    file.rect(10, 60, 190, 32, 'F');
    file.text('Student name:', 12, 67);
    file.text('Academic session:', 12, 74);
    file.text('Academic term:', 12, 81);
    file.text('Assessment:', 12, 88);
    file.setFont('Poppins');
    file.text(`${studentName.toUpperCase()}`, 70, 67);
    file.text(`${academicSession}`, 70, 74);
    file.text(`${academicTerm}`, 70, 81);
    file.text(`${assessmentType}`, 70, 88);
    file.setFontSize(15);
    file.setFont('Quardratic')
    file.setTextColor(9, 10, 94);
    file.text('Subjects and Scores', 10, 100);
    file.setTextColor(255, 255, 255);
    file.line(10, 102, 200, 102);
    file.setFillColor(10, 0, 100);
    file.setFont('PoppinsB');
    file.rect(10, 104, 190, 10, 'F');
    file.text('Subjects', 12, 110);
    file.text('Scores', 140, 110);
    file.setFontSize(13);
    file.setTextColor(0, 0, 0);
    file.setFont('Poppins');

    var yAxis = 104;

    for (var i = 0; i < assessments.length; i++) {
        if (i % 2 === 0) {
            file.setFillColor(217, 217, 231);
        } else {
            file.setFillColor(139, 137, 165);
        }

        file.rect(10, (yAxis + 10), 190, 10, 'F');
        file.text(`${assessments[i].subject}`, 12, (yAxis + 16));
        file.text(`${assessments[i].score}`, 147, (yAxis + 16));
        yAxis += 10;
    }

    file.setFont('Quardratic');
    file.setFontSize(15);
    file.setTextColor(9, 10, 94);
    file.text('Project', 10, (yAxis + 17));
    file.setTextColor(0, 0, 0);
    file.line(10, (yAxis + 19), 200, (yAxis + 19));
    file.setFont('PoppinsB');
    file.setFillColor(217, 217, 231);
    file.rect(10, (yAxis + 21), 190, 17, 'F');
    file.setFontSize(13);
    file.text('Project title:', 12, (yAxis + 27));
    file.text('Project score:', 12, (yAxis + 34));
    file.setFont('Poppins');
    file.text(`${projectTitle}`, 50, (yAxis + 27));
    file.text(`${projectScore}`, 50, (yAxis + 34));

    file.save(`${studentName}_${academicSession}_${academicTerm}_${assessmentType}.pdf`);
}

/******************************************************************************
 ******************************************************************************
 *******************Parent Controls********************************************
 ******************************************************************************
 *****************************************************************************/
 function downloadPaymentReciept(index) {
    const child = children[index]
    const file = new jsPDF();

    file.addImage(transparentLogoURI, 10, 10, 50, 40);
    file.addImage(schoolAddressURI, 60, 10, 130, 40);
    file.setFont('Nunito-Bold')
    file.setFontSize(16);
    file.text(`School Fees E-receipt for ${child.paymentTerm} ${child.paymentSession} Academic Session`, 20, 60);
    file.setFontSize(14);
    file.setFont('Nunito-Regular');
    file.text('Student name:', 10, 75);
    file.setFont('Nunito-Bold');
    file.text(`${child.studentName.toUpperCase()}`, 50, 75);
    file.setFont('Nunito-Regular');
    file.text('Amount paid:', 10, 85);
    file.setFont('Nunito-Bold');
    file.text(`N${child.paymentMade.toLocaleString()}`, 50, 85);
    file.setFont('Nunito-Regular');
    file.text('Payment status:', 10, 95);
    file.setFont('Nunito-Bold');
    file.text(`${child.payment}`, 50, 95);
    file.text('Comment:', 10, 110);
    file.setFont('Poppins');

    if (child.payment === 'Partial Payment') {
        file.text('Our record has shown that you have not complete the school fees payment', 10, 120);
        file.text(`for ${child.studentName.toUpperCase()}.`, 10, 127);
        file.text('Please complete the payment soon.', 10, 140);
        file.text('Thank you for choosing Salsabeel.', 10, 160);
        file.setFont('Nunito-Bold');
        file.text('Signed', 10, 180);
        file.text('Salsabeel Financial Officer', 10, 190);
    } else {
        file.text(`The school fees payment for this student is complete.`, 10, 120);
        file.text('Thank you for choosing Salsabeel.', 10, 140);
        file.setFont('Nunito-Bold');
        file.text('Signed', 10, 160);
        file.text('Salsabeel Financial Officer', 10, 170);
    }

    file.save(`Receipt for ${child.studentName.toUpperCase()}.pdf`);
}

function validateFileExtension(fileName) {
    var indexOfDot = fileName.indexOf('.');
    var fileExtension = '';

    for (var i = 0, loopingLength = (fileName.length) - indexOfDot; i < loopingLength; i++, indexOfDot++) {
        fileExtension += fileName[indexOfDot];
    }

    return ((fileExtension === '.png') || (fileExtension === '.jpg') || (fileExtension === '.jpeg'));
}

function sendMesage() {
    const reciepientName = 'proprietor';
    const type = 'proprietor';
    const messageText = messageContentText.value;

    if (!reciepientName || !messageText) {
        showNotificationDialog('Cannot Proceed', 'Cannot proceed with empty fields.');
        return;
    }

    const message = `${messageText} Sent by a parent, ${parentName.innerText}`;

    showPleaseWait();
    fetch('send_message', {
        body: JSON.stringify({ reciepientName, message, type }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ sent }) => {
        hidePleaseWait();

        if (!sent) {
            showNotificationDialog('Sending Failed', 'The message was not sent.');
        } else {
            showNotificationDialog('Message Sent', 'Your message was sent successfully');
        }
    });
}

function submitReceipt() {
    const file = receiptSubmissionField.files[0];

    if (!file) {
        showNotificationDialog('No File', 'No file was selected.');
        return;
    }

    if (!validateFileExtension(file.name)) {
        const reason = 'The file extesions allowed are .png, .jpg, and .jpeg. Make sure that your file is having the correct file extension.';
        showNotificationDialog('Invalid File', 'The file extension is invalid.', reason);
        return;
    }

    if (file.size > 307200) {
        showNotificationDialog('Submission Failed', 'The file size has exceeded the maximum limit.');
        return;
    }

    const formData = new FormData();
    const senderNameField = document.createElement('input');
    senderNameField.setAttribute('type', 'text');
    senderNameField.value = parentName.innerHTML.toLowerCase();

    formData.append('file', file);
    formData.append('name', senderNameField.value);
    fetch('submit_receipt', {
        body: formData,
        method: 'POST'
    }).then(res => res.json()).then(({ submitted }) => {
        hidePleaseWait();

        if (!submitted) {
            showNotificationDialog('Submission Failed', 'The file was not submitted because it has already been submitted. Rename the file and try again.');
        } else {
            showNotificationDialog('Submission Successful', 'The file has been submitted successfully.');
        }
    }).catch(err => console.error(err));
}

function fetchReceipts() {
    const session = sessionField.value;
    const term = termField.value;

    showPleaseWait();
    fetch('fetch_receipts', {
        body: JSON.stringify({ session, term, parentName: parentName.innerText.toLowerCase() }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ data }) => {
        hidePleaseWait();
        
        if (!data) {
            receiptsSection.style.display = 'none';
            showNotificationDialog('Receipts Unavailable', 'The receipts you requested are unavailable.');
        } else {
            receiptsSection.style.display = 'flex';
            showReceipts(data);
        }
    }).catch(err => console.error(err));
}

function showReceipts(data) {
    receipts.innerHTML = data.map((receipt) => {
        return `
        <div class="child payment-info">
            <p class="detail">Payment Status for <span class="student-name">${receipt.studentName}</span></p>
            <p class="child-info">School fees status: <span class="detail">${receipt.payment || "No amount was paid."}</span></p>
            ${
                receipt.payment && `<p class="child-info">Amount paid: <span class="detail">N${receipt.paymentMade.toLocaleString()}</span></p><button class="payment-reciept">Download E-receipt</button>`
            }
        </div>
        `
    }).join('');
    addReceiptButtons(data);
}

function addReceiptButtons(data) {
    const paymentInfo = document.querySelectorAll('.payment-info');
    const downloadRecieptButtons = document.querySelectorAll('.payment-reciept');

    children = data;
    paymentInfo.forEach((info, index) => {
        info.id = index;
    });

    if (downloadRecieptButtons) {
        downloadRecieptButtons.forEach(button => {
            button.addEventListener('click', () => {
                downloadPaymentReciept(Number(button.parentElement.id));
            });
        });
    }
}

const parentNameField = document.querySelector('.parent-name');
const parentName = document.querySelector('.user-text');

const messageContentText = document.getElementById('message-content');
const sendMessageButton = document.querySelector('.send-message');
const receiptSubmissionForm = document.getElementById('receipt-submission-form');
const receiptSubmissionField = document.getElementById('receipt-submission-field');
const sessionField = document.getElementById('fetch-academic-session');
const termField = document.getElementById('fetch-academic-term');
const fetchReceiptsButton = document.querySelector('.fetch-receipts-button');
const receiptsSection = document.querySelector('.children-receipts');
const receipts = document.querySelector('.receipts');
var children = [];

fetchReceiptsButton.addEventListener('click', fetchReceipts);

sendMessageButton.addEventListener('click', () => {
    showConfirmationDialog('Send Message?', 'Do you want to send this message?', sendMesage);
});

receiptSubmissionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showConfirmationDialog('Submit Receipt?', 'Do want to submit the online/bank payment receipt?', submitReceipt);
});

/******************************************************************************
 ******************************************************************************
 ******************View Examination********************************************
 ******************************************************************************
 *****************************************************************************/
 function getResultInformation() {
    const studentName = document.getElementById('view-result-student-names').value.toLowerCase();
    const examinationYear = document.getElementById('view-result-academic-session').value;
    const examinationTerm = document.getElementById('view-result-academic-term').value;
    
    showPleaseWait();
    fetch('view_parent_results', {
        method: 'POST',
        body: JSON.stringify({ studentName, examinationYear, examinationTerm }),
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ success, text, resultData }) => {
        hidePleaseWait();

        if (!resultData) {
            viewResultArea.style.display = 'none';
            showNotificationDialog(success, text);
        } else {
            displayViewInformation(resultData);
            viewResultArea.style.display = 'flex';
        }
    });
}

function displayViewInformation(resultData) {
    const downloadResultButton = document.getElementById('download-result-button');
    const viewResultTable = document.getElementById('view-scores-table-body');
    const viewResultBoxes = document.querySelector('.view-scores-boxes');
    const studentNameText = document.querySelector('.view-student-name-text');
    const academicSessionText = document.querySelector('.view-academic-session-text');
    const academicTermText = document.querySelector('.view-academic-term-text');
    const totalScoreText = document.querySelector('.total-score-text');
    const averageText = document.querySelector('.average-text');
    const positionText = document.querySelector('.position-text');

    studentNameText.innerText = resultData.studentName;
    academicSessionText.innerText = resultData.examinationYear;
    academicTermText.innerText = resultData.examinationTerm;
    totalScoreText.innerText = resultData.total;
    averageText.innerText = resultData.average;
    positionText.innerText = resultData.position;

    viewResultTable.innerHTML = resultData.selectedSubjects.map((subject, index) => {
        return (`
        <tr>
            <td>${subject}</td>
            <td class="center">${resultData.testScores[index]}</td>
            <td class="center">${resultData.examScores[index]}</td>
            <td class="center">${resultData.totalScores[index]}</td>
            <td class="center">${resultData.grades[index]}</td>
        </tr>
        `)
    }).join('');

    viewResultBoxes.innerHTML = resultData.selectedSubjects.map((subject, index) => {
        return (`
            <div class="result-box">
                <p class="result-box-title description-text">${subject}</p>
                <p class="description-text">CA score: <b class="description-text">${resultData.testScores[index]}</b></p>
                <p class="description-text">Exam score: <b class="description-text">${resultData.examScores[index]}</b></p>
                <p class="description-text">Total score: <b class="description-text">${resultData.totalScores[index]}</b></p>
                <p class="description-text">Grade: <b class="description-text">${resultData.grades[index]}</b></p>
            </div>
        `)
    }).join('');

    downloadResultButton.addEventListener('click', () => downloadResult(resultData));
}

const viewFetchResultButton = document.getElementById('view-fetch-result');
const viewResultArea = document.querySelector('.view-result-area');

try {
    viewFetchResultButton.addEventListener('click', getResultInformation);
} catch (e) {}

/******************************************************************************
 ******************************************************************************
 *****************Download Examination*****************************************
 ******************************************************************************
 *****************************************************************************/
 function downloadResult(resultData) {
    var doc = jsPDF();

    doc.addImage(transparentLogoURI, 10, 10, 35, 27);
    doc.addImage(schoolAddressURI, 58, 10, 100, 28);
    //doc.addImage(urlImage, 168, 66, 32, 32)
    doc.setFont('Quardratic');
    doc.setFontSize(15);
    doc.setTextColor(143, 105, 0);
    doc.text('Student Examination Result', 75, 43);
    doc.setFontSize(12);
    doc.text('Basic Information', 10, 50);
    doc.line(10, 52, 200, 52);
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(10);
    doc.setFont('PoppinsB');
    doc.text('Student name:', 10, 57);
    doc.text('Examination year: ', 10, 62);
    doc.text('Academic term:', 10, 67);
    doc.text('Class students:', 125, 57);
    doc.setFont('Poppins');
    doc.text(`${resultData.numberOfStudents}`, 165, 57)

    if (resultData.vacationDate) {
        doc.setFont('PoppinsB');
        doc.text('Date of vacation:', 125, 62);
        doc.text('Date of resumption:', 125, 67);
        doc.setFont('Poppins');
        doc.text(`${resultData.vacationDate}`, 165, 62);
        doc.text(`${resultData.resumptionDate}`, 165, 67);
    }

    doc.setFont('Poppins');
    doc.text(`${resultData.studentName.toUpperCase()}`, 53, 57);
    doc.text(`${resultData.examinationYear}`, 53, 62);
    doc.text(`${resultData.examinationTerm}`, 53, 67);
    doc.setFont('Quardratic');
    doc.setTextColor(143, 105, 0);
    doc.setFontSize(12);
    doc.text('Subjects and Scores', 10, 74);
    doc.setTextColor(0, 0, 0)
    doc.line(10, 76, 200, 76);
    doc.setFontSize(10);

    var yCoordinate = drawTable(doc, resultData, 10, 78);

    doc.setFont('Quardratic');
    doc.setFontSize(12);
    doc.setTextColor(143, 105, 0);
    doc.text('Total Score, Position, and Average', 10, yCoordinate + 8);
    doc.line(10, (yCoordinate + 10), 200, (yCoordinate + 10));
    doc.setFont('PoppinsB');
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.text('Total score:', 10, (yCoordinate + 15));
    doc.text('Position:', 90, (yCoordinate + 15));
    doc.text('Average:', 172, (yCoordinate + 15));
    doc.setFont('Poppins');
    doc.text(`${resultData.total.toLocaleString()}`, 32, (yCoordinate + 15));
    doc.text(`${toOrdinalPosition(resultData.position)}`, 107, (yCoordinate + 15));
    doc.text(`${resultData.average}`, 190, (yCoordinate + 15));
    doc.setFont('Quardratic');
    doc.setFontSize(12);
    doc.setTextColor(143, 105, 0);

    if (resultData.headComment) {
        doc.text('Principal/Head Teacher\'s Comment', 10, (yCoordinate + 22));
        doc.setTextColor(0, 0, 0);
        doc.line(10, (yCoordinate + 24), 200, (yCoordinate + 24));
        doc.setFontSize(12);
        doc.setFont('JRecursive');
        doc.text(`${resultData.headComment}`, 10, (yCoordinate + 32));
    }
    
    doc.save(`${resultData.examinationYear} ${resultData.examinationTerm} result for ${resultData.studentName.toUpperCase()}.pdf`);
}

function drawTable(doc, resultData, x, y) {
    var xCoordinate = x + 3;
    var yCoordinate = y + 6;
    var { selectedSubjects, testScores, examScores, totalScores, grades } = resultData;

    doc.setFillColor(255, 187, 0);
    doc.rect(x, y, 190, 10, 'F');
    doc.setFont('PoppinsB');
    doc.setTextColor(255, 255, 255);
    doc.text('Subjects', xCoordinate + 10, yCoordinate);
    doc.text('CA Scores', 75, yCoordinate);
    doc.text('Examination Scores', 105, yCoordinate);
    doc.text('Total', 155, yCoordinate);
    doc.text('Grades', 177, yCoordinate);
    doc.setFont('Poppins');

    xCoordinate = 10;
    yCoordinate = y + 10;

    for (var i = 0; i < selectedSubjects.length; i++) {
        if (i % 2 === 0) {
            doc.setFillColor(206, 206, 206);
        } else {
            doc.setFillColor(240, 240, 240);
        }

        doc.rect(xCoordinate, yCoordinate, 190, 10, 'F');
        doc.setTextColor(0, 0, 0);
        doc.text(selectedSubjects[i], 13, yCoordinate + 6);
        doc.text(`${testScores[i]}`, 83, yCoordinate + 6);
        doc.text(`${examScores[i]}`, 125, yCoordinate + 6);
        doc.text(`${totalScores[i]}`, 158, yCoordinate + 6);
        doc.text(`${grades[i]}`, 183, yCoordinate + 6);
        yCoordinate += 10;
    }

    return yCoordinate ;
}

function toOrdinalPosition(position) {
    var position = position.toString();
    var length = position.length;

    if (position == 1 || ((length > 1 && position[length - 1] == 1) && (position[length - 2] != 1))) {
        return position + 'st';
    } else if (position == 2 || (length > 1 && position[length - 1] == 2) && (position[length - 2] != 1)) {
        return position + 'nd';
    } else if (position == 3 || (position > 1 && position[length - 1] == 3) && (position[length - 2] != 1)) {
        return position + 'rd';
    } else return position + 'th';
}