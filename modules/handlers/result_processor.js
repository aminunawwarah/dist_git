const fs = require('fs');

function processResult(studentName, selectedSubjects, examinationYear, examinationTerm, examScores, currentStudent, vacationDate, resumptionDate, headComment) {
    var firstCAScores = [];
    var secondCAScores = [];
    var testScores = [];
    var totalScores = [];
    var grades = [];
    var total;
    var average;

    firstCAScores = getAssessmentScores(selectedSubjects, studentName, examinationYear, examinationTerm, 'First CA');
    secondCAScores = getAssessmentScores(selectedSubjects, studentName, examinationYear, examinationTerm, 'Second CA');
    testScores = sumScores(firstCAScores, secondCAScores);
    totalScores = sumScores(testScores, examScores);
    total = sum(totalScores);
    average = calculateAverage(totalScores);
    
    if (currentStudent.studentClass.includes('SSS')) {
        grades = gradeSenior(totalScores);
    } else {
        grades = gradeJunior(totalScores);
    }

    var data = {
        studentName,
        examinationYear,
        examinationTerm,
        vacationDate,
        resumptionDate,
        selectedSubjects,
        testScores,
        examScores,
        totalScores,
        grades,
        average,
        total,
        headComment
    };

    writeResult(data);
}

function getAssessmentScores(selectedSubjects, studentName, examinationYear, examinationTerm, assessment) {
    var scores = [];
    var data = [];
    var testData;

    if (!fs.existsSync(`./db/assessments/${studentName}/${studentName}_${examinationTerm}_${examinationYear}_${assessment}.json`)) {
        for (var i = 0; i < selectedSubjects.length; i++) {
            scores[i] = 0
        }
        
        return scores;
    } else {
        testData = JSON.parse(fs.readFileSync(`./db/assessments/${studentName}/${studentName}_${examinationTerm}_${examinationYear}_${assessment}.json`));

        for (var i = 0; i < selectedSubjects.length; i++) {
            var [value] = testData.assessments.filter(test => test.subject === selectedSubjects[i]);
            
            if (!value) {
                data[i] = { subject: selectedSubjects[i], score: 0 }
            } else {
                data[i] = value;
            }

            scores[i] = data[i].score;
        }
    }

    return scores;
}

function sumScores(arg1, arg2) {
    var total = [];

    for (var i = 0; i < arg1.length; i++) {
        total[i] = arg1[i] + arg2[i];
    }

    return total;
}

function gradeSenior(totalScores) {
    var grades = [];

    for (var i = 0; i < totalScores.length; i++) {
        if (totalScores[i] >= 75) {
            grades[i] = 'A1';
        } else if (totalScores[i] >= 70) {
            grades[i] = 'B2';
        } else if (totalScores[i] >= 65) {
            grades[i] = 'B3';
        } else if (totalScores[i] >= 60) {
            grades[i] = 'C4';
        } else if (totalScores[i] >= 55) {
            grades[i] = 'C5';
        } else if (totalScores[i] >= 50) {
            grades[i] = 'C6';
        } else if (totalScores[i] >= 45) {
            grades[i] = 'D7';
        } else if (totalScores[i] >= 40) {
            grades[i] = 'E8';
        } else {
            grades[i] = 'F9'
        }
    }

    return grades;
}

function gradeJunior(totalScores) {
    var grades = [];

    for (var i = 0; i < totalScores.length; i++) {
        if (totalScores[i] >= 70) {
            grades[i] = 'A';
        } else if (totalScores[i] >= 60) {
            grades[i] = 'B';
        } else if (totalScores[i] >= 50) {
            grades[i] = 'C';
        } else if (totalScores[i] >= 45) {
            grades[i] = 'D';
        } else if (totalScores[i] >= 40) {
            grades[i] = 'E';
        } else {
            grades[i] = 'F';
        }
    }

    return grades;
}

function sum(totalScores) {
    var total = 0;

    for (var i = 0; i < totalScores.length; i++) {
        total += totalScores[i];
    }

    return total;
}

function calculateAverage(totalScores) {
    return (sum(totalScores) / totalScores.length).toFixed(2);
}

function writeResult(data) {
    const {
        studentName,
        examinationYear,
        examinationTerm,
    } = data;

    fs.writeFileSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`, JSON.stringify(data, null, '\t'));
}

module.exports = { processResult, gradeJunior, gradeSenior };