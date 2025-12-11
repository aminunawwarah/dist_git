function getClassInfo(selectedClass) {
    showPleaseWait();
    fetch('get_class_info', {
        body: JSON.stringify({selectedClass}),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    }).then(res => res.json()).then(({ info, found }) => {
        hidePleaseWait();

        if (!found) {
            showNotificationDialog('Information Unavailable', 'The class information is unavailable.');
        } else {
            classesContainer.style.display = 'none';
            classInformationContainer.style.display = 'flex';
            showClassInfomation(selectedClass, info);
        }
    });
}

function showClassInfomation(className, data) {
    const classStudentsContainer = document.querySelector('.class-students');

    document.querySelector('.number-of-students').innerText = 'Total number of students in the class: ' + data.length;
    document.querySelector('.class-info').innerText = `Students in ${className}`;
    classStudentsContainer.innerHTML = data.map(student => {
        return `
            <div class="class-student-information-box">
                <p class="description-text student-name-text student-name">Student name: <span class="description-text name-of-student">${student.studentName}</span></p>
                <p class="description-text student-parent-text student-name">Parent name: ${student.parentName}</p>
                <p class="description-text student-admission-text">Admitted on: ${student.admissionDate}</p>
            </div>
        `;
    }).join('');

    prepareAssessmentAccess();
}

function prepareAssessmentAccess() {
    const addAssessmentButtons = document.querySelectorAll('.add-assessment');
    const nameOfStudents = document.querySelectorAll('.name-of-student');

    addAssessmentButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            showNextFormSection(0);
            document.querySelector('.assessment-student-name').innerText = nameOfStudents[index].innerText;
            assessmentOverlay.style.zIndex = 1;
            assessmentOverlay.style.opacity = 1;
        });
    });
}

const classBoxes = document.querySelectorAll('.class-box');
const classesContainer = document.querySelector('.classes');
const classInformationContainer = document.querySelector('.class-information');
const closeClassInformationButton = document.querySelector('.close-class-information');
const assessmentOverlay = document.querySelector('.assessment');
const closeAssessment = document.querySelector('.close-assessment-box');
const classNames = document.querySelectorAll('.class-name');

classBoxes.forEach((box, index) => {
    box.addEventListener('click', () => {
        getClassInfo(classNames[index].innerText);
    });
});

closeAssessment.addEventListener('click', () => {
    assessmentOverlay.style.opacity = 0;
    assessmentOverlay.style.zIndex = -1;
});

closeClassInformationButton.addEventListener('click', () => {
    classInformationContainer.style.display = 'none';
    classesContainer.style.display = 'flex';
});