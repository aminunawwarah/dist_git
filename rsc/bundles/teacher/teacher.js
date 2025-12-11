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
 ***********************Tab Options********************************************
 ******************************************************************************
 *****************************************************************************/
 function alternateOptions(tabs, options, index) {
    document.querySelectorAll(tabs).forEach(tab => {
        tab.classList.remove('selected-option');
    });

    document.querySelectorAll(options).forEach(option => {
        option.style.display = 'none';
    })

    document.querySelectorAll(tabs)[index].classList.add('selected-option');
    document.querySelectorAll(options)[index].style.display = 'flex';
}

function addListeners(tabs, target) {
    document.querySelectorAll(tabs).forEach((tab, index) => {
        tab.addEventListener('click', () => alternateOptions(tabs, target, index));
    });

    document.querySelectorAll(target)[0].style.display = 'flex';
}

addListeners('.examination-tab', '.examination-option');
//Test tabs
addListeners('.test-tab', '.test-option');

/******************************************************************************
 ******************************************************************************
 *****************Teacher Controls********************************************
 ******************************************************************************
 *****************************************************************************/
 function viewStudentInformation() {
    const studentName = studentInfoNameField.value;

    if (!studentName) {
        showNotificationDialog('Name Missing', 'The student name is missing.');
        return;
    }

    showPleaseWait();
    fetch('view_student_information', {
        body: JSON.stringify({ studentName }),
        headers: { 'Content-Type': 'application/json'},
        method: 'POST'
    }).then(res => res.json()).then(({ found, currentStudent }) => {
        hidePleaseWait();
        if (!found) {
            const info = `We can't find any student with the name, ${studentName}, in our students list. This may be due to the fact that the student have not been registered. If the student you're looking for exists, then you probably have misspelled the student name. Confirm that the name you provided is correct and try again.`;
            document.querySelector('.student-information-box').style.display = 'none';
            showNotificationDialog('Not Found', 'The information is not found.', info);
        } else {
            document.querySelector('.student-information-box').style.display = 'block';
            document.querySelector('.student-name-text').innerText = `Student name: ${ currentStudent.studentName }`;
            document.querySelector('.student-parent-text').innerText = `Parent name: ${ currentStudent.parentName }`;
            document.querySelector('.student-class-text').innerText = `Current Class: ${ currentStudent.studentClass }`;
            document.querySelector('.student-addmission-text').innerText = `Admitted on: ${ currentStudent.admissionDate }`;
        }
    }).catch(err => console.error(err));
}

function updateStudentClass() {
    const studentName = updateStudentNameField.value;
    const previousClass = previousClassField.value;
    const newClass = newClassField.value;

    if (!studentName) {
        showNotificationDialog('Name Missing', 'The student name is missing.');
        return;
    }

    if (previousClass === newClass) {
        showNotificationDialog('Update Failed', 'The classes cannot be the same.');
        return;
    }

    showPleaseWait();
    fetch('update_student_class', {
        body: JSON.stringify({ studentName, previousClass, newClass }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ updated, exists }) => {
        hidePleaseWait();

        if (updated) {
            showNotificationDialog('Update Successful', 'The information have been updated.');
        } else if (!exists) {
            showNotificationDialog('Update Failed', `The student does not exist in ${previousClass}.`);
        } else if (exists) {
            showNotificationDialog('Update Failed', `The student is already in ${newClass}.`);
        }
    }).catch(err => console.error(err));
}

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

const studentInfoNameField = document.getElementById('info-student-name');
const viewInfoButton = document.querySelector('.view-student-info-button');
const updateStudentNameField = document.getElementById('update-student-name');
const previousClassField = document.getElementById('previous-class');
const newClassField = document.getElementById('new-class');
const updateStudentButton = document.querySelector('.update-student-button');
const questionsForm = document.getElementById('questions-form');
const questionsField = document.getElementById('questions-field'); 
const staffClass = document.querySelector('.staff-class').innerText;
const staffNameField = document.getElementById('staff-name-field');

questionsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    uploadQuestions();
});

viewInfoButton.addEventListener('click', viewStudentInformation);
updateStudentButton.addEventListener('click', updateStudentClass);


/******************************************************************************
 ******************************************************************************
 **********************Date Pickers********************************************
 ******************************************************************************
 *****************************************************************************/
 createScrollDateContainer('process-vacation-date', 2024, 2030);
 createScrollDateContainer('process-resumption-date', 2024, 2030)
 createScrollDateContainer('update-result-vacation', 2024, 2030);
 createScrollDateContainer('update-result-resumption', 2024, 2030);

/******************************************************************************
 ******************************************************************************
 *****************Process Examination******************************************
 ******************************************************************************
 *****************************************************************************/
 function obtainStudentNames() {
    const selectedClass = document.getElementById('process-examination-class-list').value;

    showPleaseWait();
    fetch('obtain-student-names', {
        body: JSON.stringify({ selectedClass }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ studentNames, subjects }) => {
        hidePleaseWait();

        if (studentNames.length < 1) {
            showNotificationDialog('No Students', 'There are no students registered in the selected class.');
            processExaminationArea.style.display = 'none';
        } else if (subjects.length < 1) {
            showNotificationDialog('No Subjects', 'There are no subjects available for the selected class.');
            processExaminationArea.style.display = 'none';
        } else {
            renderProcessStudentNames(studentNames, subjects);
            processExaminationArea.style.display = 'flex';
        }
    })
}

function renderProcessStudentNames(studentNames, subjects) {
    const studentsListOption = document.getElementById('process-examination-student-name');
    const subjectFieldsArea = document.querySelector('.process-result-subjects');

    studentsListOption.innerHTML = studentNames.map(studentName => {
        return (`
            <option>${studentName}</option>
        `)
    }).join('');

    subjectFieldsArea.innerHTML = subjects.map(subject => {
        return (`
            <div>
                <label>Score for <b class="description-text process-exam-subject">${subject}</b>:</label><br>
                <input class="process-exam-score" type="number" placeholder="Score for ${subject} examination...">
            </div>    
        `)
    }).join('');
}

function uploadExamination() {
    const { examScores, selectedSubjects } = extractProcessScore();
    const studentName = document.getElementById('process-examination-student-name').value;
    const examinationYear = document.getElementById('process-result-academic-session').value;
    const examinationTerm = document.getElementById('process-result-academic-term').value;
    const vacationDate = document.getElementById('process-vacation-date-date-input').value;
    const resumptionDate = document.getElementById('process-resumption-date-date-input').value;
    const headComment = document.getElementById('process-comments').value;

    if (!validateExaminationScores(examScores)) {
        showNotificationDialog('Invalid Score(s)', 'Some scores are invalid.', 'Examination scores must not be greater than 60 and not be less than 0. The result won\'t be uploaded if any examination score is not within the valid range. Check the scores you provided and replace any invalid score with a valid one.');
        return;
    }

    if (!vacationDate || !resumptionDate) {
        showNotificationDialog('Dates Required', 'The vacation and resumption dates are required.');
        return;
    }

    showPleaseWait();
    fetch('result_upload', {
        body: JSON.stringify({ 
            studentName: studentName.toLowerCase(), 
            selectedSubjects,
            examinationYear, 
            examinationTerm,
            examScores,
            vacationDate,
            resumptionDate,
            headComment
         }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json'}
    }).then(res => res.json()).then(({ found, exists, uploaded }) => {
        hidePleaseWait();
        if (uploaded)
            showNotificationDialog('Uploaded Successfully', 'The result has been successfully uploaded.');
        else if (exists)
            showNotificationDialog('Upload Failed', "Upload failed because the result has been uploaded.");   
        else if (!found)
            showNotificationDialog('Upload Failed', 'Upload failed because the student is not registered.');
    });
}

function extractProcessScore() {
    const scoreFields = document.querySelectorAll('.process-exam-score');
    const subjectTitles = document.querySelectorAll('.process-exam-subject');
    const examScores = [];
    const selectedSubjects = [];

    for (var i = 0; i < scoreFields.length; i++) {
        examScores[i] = Number(scoreFields[i].value);
        selectedSubjects[i] = subjectTitles[i].innerText;
    }

    return { examScores, selectedSubjects };
}

function validateExaminationScores(examScores) {
    for (var i = 0; i < examScores.length; i++) {
        if ((examScores[i] > 60) || (examScores[i] < 0)) {
            return false;
        }
    }

    return true;
}

const obtainProcessStudentNamesButton = document.getElementById('obtain-examination-students-process-button');
const uploadExaminationButton = document.getElementById('upload-examination-button');
const processExaminationArea = document.querySelector('.process-examination-area');

try {
    uploadExaminationButton.addEventListener('click', uploadExamination);
    obtainProcessStudentNamesButton.addEventListener('click', obtainStudentNames);
} catch (error) {}

/******************************************************************************
 ******************************************************************************
 *****************Update Examination*******************************************
 ******************************************************************************
 *****************************************************************************/
 function uploadUpdatedResult() {
    const studentName = document.getElementById('update-result-student-names').value;
    const examinationYear = document.getElementById('update-result-academic-session').value;
    const examinationTerm = document.getElementById('update-result-academic-term').value;
    const vacationDate = document.getElementById('update-result-vacation-date-input').value;
    const resumptionDate = document.getElementById('update-result-resumption-date-input').value;
    const headComment = document.getElementById('update-comments').value;
    const { examScores, selectedSubjects } = extractUpdateScore();

    if (!validateExaminationScores(examScores)) {
        showNotificationDialog('Can\'t Update', 'Unable to update the information due to some invalid scores.', 'Examination scores must not be greater than 60 and not be less than 0. The result won\'t be updated if any examination score is not within the valid range. Check the scores you provided and replace any invalid score with a valid one.');
        return;
    }
 
    showPleaseWait();
    fetch('result_update', {
        method: 'POST',
        body: JSON.stringify({ 
            studentName,
            examinationYear,
            examinationTerm,
            vacationDate,
            resumptionDate,
            selectedSubjects,
            headComment,
            examScores
        }),
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ success, text, resultData }) => {
        hidePleaseWait();
        showNotificationDialog(success, text);

        if (resultData) {
            displayInformation(resultData);
        }
    });
}

function retrieveResult() {
    const studentName = document.getElementById('update-result-student-names').value.toLowerCase();
    const examinationYear = document.getElementById('update-result-academic-session').value;
    const examinationTerm = document.getElementById('update-result-academic-term').value;

    showPleaseWait();
    fetch('view_results', {
        method: 'POST',
        body: JSON.stringify({ studentName, examinationYear, examinationTerm }),
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ submitted, resultData }) => {
        hidePleaseWait();

        if (!submitted) {
            updateResultArea.style.display = 'none';
            showNotificationDialog('Result Unavailable', 'The result with the information you provided does not exist.');
        } else {
            displayInformation(resultData);
            updateResultArea.style.display = 'flex';
        }
    });
}

function displayInformation(resultData) {
    const vacationDateField = document.getElementById('update-result-vacation-date-input');
    const resumptionDateField = document.getElementById('update-result-resumption-date-input');
    const commentsOptions = document.getElementById('update-comments');
    const examinationScoresArea = document.querySelector('.update-examination-subjects-area');
    const studentNameText = document.querySelector('.update-student-name');
    const academicSessionText = document.querySelector('.update-academic-session-text');
    const academicTermText = document.querySelector('.update-academic-term-text');

    vacationDateField.value = resultData.vacationDate || 'Unavailable';
    resumptionDateField.value = resultData.resumptionDate || 'Unavailable';
    commentsOptions.value = resultData.headComment || 'No comment selected';
    studentNameText.innerText = resultData.studentName;
    academicSessionText.innerText = resultData.examinationYear;
    academicTermText.innerText = resultData.examinationTerm;

    examinationScoresArea.innerHTML = resultData.selectedSubjects.map((subject, index) => {
        return (`
            <div>
                <label>Score for <b class="update-subject description-text">${subject}</b></label><br>
                <input class="update-score" type="number" placeholder="Initial score: ${resultData.examScores[index]}" value="${resultData.examScores[index]}">
            </div>
        `)
    }).join('');
}

function extractUpdateScore() {
    const scoreFields = document.querySelectorAll('.update-score');
    const subjectTitles = document.querySelectorAll('.update-subject');
    const examScores = [];
    const selectedSubjects = [];

    for (var i = 0; i < scoreFields.length; i++) {
        examScores[i] = Number(scoreFields[i].value);
        selectedSubjects[i] = subjectTitles[i].innerText;
    }

    return { examScores, selectedSubjects };
}

const retrieveResultButton = document.getElementById('update-fetch-result');
const updateExaminationButton = document.getElementById('update-examination-button');
const updateResultArea = document.querySelector('.update-result-area');

try {
    retrieveResultButton.addEventListener('click', retrieveResult);
    updateExaminationButton.addEventListener('click', uploadUpdatedResult);
} catch (e) {}

/******************************************************************************
 ******************************************************************************
 *****************View Examination*********************************************
 ******************************************************************************
 *****************************************************************************/
 function getResultInformation() {
    const studentName = document.getElementById('view-result-student-names').value.toLowerCase();
    const examinationYear = document.getElementById('view-result-academic-session').value;
    const examinationTerm = document.getElementById('view-result-academic-term').value;

    showPleaseWait();
    fetch('view_results', {
        method: 'POST',
        body: JSON.stringify({ studentName, examinationYear, examinationTerm }),
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ submitted, resultData }) => {
        hidePleaseWait();

        if (!submitted) {
            viewResultArea.style.display = 'none';
            showNotificationDialog('Result Unavailable', 'The result with the information you provided does not exist.');
        } else {
            displayViewInformation(resultData);
            viewResultArea.style.display = 'flex';
        }
    });
}

function displayViewInformation(resultData) {
    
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

    result = resultData;
}

const viewFetchResultButton = document.getElementById('view-fetch-result');
const viewResultArea = document.querySelector('.view-result-area');
const downloadResultButton = document.getElementById('download-result-button');
var result;

try {
    viewFetchResultButton.addEventListener('click', getResultInformation);
    downloadResultButton.addEventListener('click', () => downloadResult(result));
} catch (e) {}

/******************************************************************************
 ******************************************************************************
 *****************Delete Examination*******************************************
 ******************************************************************************
 *****************************************************************************/
 function deleteResult() {
    const studentName = document.getElementById('delete-result-student-names').value.toLowerCase();
    const examinationYear = document.getElementById('delete-result-academic-session').value;
    const examinationTerm = document.getElementById('delete-result-academic-term').value;

    showPleaseWait();
    fetch('delete_result', {
        method: 'DELETE',
        body: JSON.stringify({ studentName, examinationYear, examinationTerm }),
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ deleted }) => {
        hidePleaseWait();

        if (!deleted)
            showNotificationDialog('Delete Failed', 'Failed to delete the result because the original result is unavailable.');
        else
            showNotificationDialog('Deleted Successfully', `The ${examinationYear} ${examinationTerm} result of ${studentName.toUpperCase()} has been deleted successfully.`);
    });
}

const deleteResultButton = document.getElementById('delete-result-button');

try {
    deleteResultButton.addEventListener('click', () => {
        showConfirmationDialog('Delete Result?', 'Are you sure you want to delete the result?', deleteResult);
    });
} catch (error) {}

/******************************************************************************
 ******************************************************************************
 *****************Download Result**********************************************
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

/******************************************************************************
 ******************************************************************************
 *****************Process Test*************************************************
 ******************************************************************************
 *****************************************************************************/
 function obtainTestStudentNames() {
    const selectedClass = document.getElementById('process-test-class-list').value;

    showPleaseWait();
    fetch('obtain-student-names', {
        body: JSON.stringify({ selectedClass }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ studentNames, subjects }) => {
        hidePleaseWait();

        if (studentNames.length < 1) {
            showNotificationDialog('No Students', 'There are no students registered in the selected class.');
            processTestArea.style.display = 'none';
        } else if (subjects.length < 1) {
            showNotificationDialog('No Subjects', 'There are no subjects available for the selected class.');
            processTestArea.style.display = 'none';
        } else {
            renderProcessTestArea(studentNames, subjects);
            processTestArea.style.display = 'flex';
        }
    });
}

function renderProcessTestArea(studentNames, subjects) {
    const studentsListOption = document.getElementById('process-test-student-name');
    const subjectFieldsArea = document.querySelector('.process-test-subjects');

    studentsListOption.innerHTML = studentNames.map(studentName => {
        return (`
            <option>${studentName}</option>
        `)
    }).join('');

    subjectFieldsArea.innerHTML = subjects.map(subject => {
        return (`
            <div>
                <label>Score for <b class="description-text process-test-subject">${subject}</b>:</label><br>
                <input class="process-test-score" type="number" placeholder="Score for ${subject} test...">
            </div>    
        `)
    }).join('');
}

function submitAssessment() {
    const { assessments, projectScore, projectTitle } = extractDetail();
    const studentName = document.getElementById('process-test-student-name').value;
    const academicSession = document.getElementById('process-test-academic-session').value;
    const academicTerm = document.getElementById('process-test-academic-term').value;
    const assessmentType = document.getElementById('process-test-assessment-type').value;
    const total = sumTestScores(assessments);

    if (!validateTestScores(assessments)) {
        showNotificationDialog('Out of Range', 'Some of the test scores you provided are invalid.', 'All test scores are validated before the test data is submitted. Test scores must be greater than 0 and not greater than 20. The test data will not be submitted if any score is not within the valid range. Replace any invalid score with a valid one.');
        return;
    }

    if (!projectScore || !projectTitle) {
        showNotificationDialog('Project Information Missing', 'The project score and title are required for the submission of the test.');
        return;
    }

    if (projectScore > 10) {
        showNotificationDialog('Out of Range', 'The project score must not be greater than 10.');
        return;
    }
    
    showPleaseWait();
    fetch('submit_assessment', {
        body: JSON.stringify({ studentName, academicSession, academicTerm, assessmentType, projectTitle, projectScore, total, assessments }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ submitted }) => {
        hidePleaseWait();
        
        if (!submitted) {
            const info = `The assessment for ${studentName} for the ${assessmentType} ${academicTerm} ${academicSession} academic session record already exists.`;
            showNotificationDialog('Submission Unsuccessful', 'The submission was not successful.', info);
        } else {
            showNotificationDialog('Submission Successful', 'The assessment was submitted successfully.');
        }
    }).catch(err => console.error(err));
}

function sumTestScores(data) {
    var total = 0;

    for (var i = 0; i < data.length; i++) {
        total += data[i].score;
    }

    return total;
}

function validateTestScores(data) {
    for (var i = 0; i < data.length; i++) {
        if ((data[i].score > 20) || (data[i].score < 0)) {
            return false;
        }
    }

    return true;
}

function extractDetail() {
    const scoresFields = document.querySelectorAll('.process-test-score');
    const titleFields = document.querySelectorAll('.process-test-subject');
    const projectTitle = document.getElementById('process-project-title').value;
    const projectScore = Number(document.getElementById('process-project-score').value);
    const assessments = [];

    for (var i = 0; i < scoresFields.length; i++) {
        assessments[i] = { subject: titleFields[i].innerText, score: Number(scoresFields[i].value) }
    }

    return { assessments, projectScore, projectTitle };
}

const processTestArea = document.querySelector('.process-test-area');
const obtainTestStudentNamesButton = document.getElementById('obtain-test-students-button');
const uploadTestButton = document.getElementById('upload-test-button');

try {
    uploadTestButton.addEventListener('click', submitAssessment);
    obtainTestStudentNamesButton.addEventListener('click', obtainTestStudentNames);
} catch (e) {}

/******************************************************************************
 ******************************************************************************
 *****************Delete Test**************************************************
 ******************************************************************************
 *****************************************************************************/
 function deleteAssessment() {
    const studentName = document.getElementById('delete-assessment-student-name').value;
    const session = document.getElementById('deletion-assessment-session').value;
    const term = document.getElementById('deletion-assessment-term').value;
    const type = document.getElementById('deletion-assessment-type').value;

    showPleaseWait();
    fetch('delete_assessment', {
        body: JSON.stringify({ studentName, session, term, type }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ deleted }) => {
        hidePleaseWait();
        
        if (!deleted) {
            showNotificationDialog('Operation Unsuccessful', `The assessment of ${studentName} for the ${type} of ${session} ${term} academic session is unavailable.`);
        } else {
            showNotificationDialog('Removal Complete', 'The assessment has been removed successfully.');
        }
    }).catch(err => console.log(err));
}

const deleteTestButton = document.getElementById('delete-assessment-button');

try {
    deleteTestButton.addEventListener('click', () => {
        showConfirmationDialog('Delete Test?', 'Are you sure you want to delete the test for the student?', deleteAssessment);
    });
} catch (error) {}

/******************************************************************************
 ******************************************************************************
 *****************View Test****************************************************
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
 *****************Update Test**************************************************
 ******************************************************************************
 *****************************************************************************/
 function getAssessment() {
    const studentName = document.getElementById('update-assessment-student-name').value.toLowerCase();
    const term = document.getElementById('update-assessment-term').value;
    const year = document.getElementById('update-assessment-session').value;
    const type = document.getElementById('update-assessment-type').value;

    showPleaseWait();
    fetch('fetch_update_assessment', {
        body: JSON.stringify({ studentName, term, year, type }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then((res) => res.json()).then(({ data }) => {
        hidePleaseWait();
        if (!data) {
            showNotificationDialog('Test Unavailable', 'The test information you\'re looking for is unavailable.');
            updateTestArea.style.display = 'none';
        } else {
            displayUpdateTestData(data);
            updateTestArea.style.display = 'flex';
        }
    });
}

function displayUpdateTestData(data) {
    const updateTestScoresArea = document.querySelector('.update-test-scores');
    const studentNameText = document.querySelector('.update-test-student-name-text');
    const testTypeText = document.querySelector('.update-test-type-text');
    const academicSessionText = document.querySelector('.update-test-academic-session-text');
    const academicTermText = document.querySelector('.update-test-academic-term-text');
    const updateProjectTitleField = document.getElementById('update-project-title');
    const updateProjectScoreField = document.getElementById('update-project-score');

    studentNameText.innerText = data.studentName;
    testTypeText.innerText = data.assessmentType;
    academicSessionText.innerText = data.academicSession;
    academicTermText.innerText = data.academicTerm;
    updateProjectTitleField.value = updateProjectTitleField.placeholder = data.projectTitle;
    updateProjectScoreField.value = updateProjectScoreField.placeholder = data.projectScore;

    updateTestScoresArea.innerHTML = data.assessments.map(test => {
        return (`
            <div>
                <label>Score for: <b class="description-text update-test-subject">${test.subject}</b></label><br>
                <input type="number" class="update-test-score" placeholder="Initial score: ${test.score}" value="${test.score}">
            </div>
        `)
    }).join('');
}

function updateAssessment() {
    const scores = [];
    const assessments = [];
    const scoreFields = document.querySelectorAll('.update-test-score');
    const subjectTexts = document.querySelectorAll('.update-test-subject');
    const studentName = document.getElementById('update-assessment-student-name').value;
    const assessmentType = document.getElementById('update-assessment-type').value;
    const academicSession = document.getElementById('update-assessment-session').value;
    const academicTerm = document.getElementById('update-assessment-term').value;
    const projectTitle = document.getElementById('update-project-title').value;
    const projectScore = Number(document.getElementById('update-project-score').value);

    for (var i = 0; i < scoreFields.length; i++) {
        scores[i] = Number(scoreFields[i].value);
        assessments[i] = { subject: subjectTexts[i].innerText, score: scores[i] };
    }

    const total = calculateScores(scores);

    if (!validateTestScores(assessments)) {
        showNotificationDialog('Out of Range', 'Some of the test scores you provided are invalid.', 'All test scores are validated before the test data is submitted. Test scores must be greater than 0 and not greater than 20. The test data will not be submitted if any score is not within the valid range. Replace any invalid score with a valid one.');
        return;
    }

    if (!projectScore || !projectTitle) {
        showNotificationDialog('Project Information Missing', 'The project score and title are required for the submission of the test.');
        return;
    }

    if (projectScore > 10) {
        showNotificationDialog('Out of Range', 'The project score must not be greater than 10.');
        return;
    }

    resultData = { studentName, academicSession, academicTerm, assessmentType, projectTitle, projectScore, total, assessments };

    showPleaseWait();
    fetch('update_assessment', {
        body: JSON.stringify({ resultData }),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ updated, resultData }) => {
        hidePleaseWait();
        if (!updated) {
            showNotificationDialog('Update Failed', 'The test could not be updated because the original assessment record with the information you provided is unavailable.');
        } else {
            showNotificationDialog('Updated Successfully', 'The test information have been updated successfully.');
            displayUpdateTestData(resultData);
        }
    });
}

function calculateScores(scores) {
    var total = 0;

    for (var i = 0; i < scores.length; i++) {
        total += scores[i]
    }

    return total;
}

const obtainUpdateTestInformationButton = document.getElementById('get-update-test-information-button');
const updateTestButton = document.getElementById('update-test-button');
const updateTestArea = document.querySelector('.update-test-area');

try {
    obtainUpdateTestInformationButton.addEventListener('click', getAssessment);
    updateTestButton.addEventListener('click', updateAssessment);
} catch (e) {}

/******************************************************************************
 ******************************************************************************
 *****************Download Test************************************************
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