const fs = require('fs');
const { assignPositions } = require('./results_position_assigner'); 
const { processResult } = require('./result_processor');

function updateResult(req, res) {
    const { 
        studentName,
        examinationYear,
        examinationTerm,
        vacationDate,
        resumptionDate,
        selectedSubjects,
        examScores,
        headComment
    } = req.body;

    if (!fs.existsSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`)) {
        res.send(JSON.stringify({ success: 'Operation Failed', text: 'The result information for the student could not be updated because the original result is no longer available.', resultData: null }));
        return;
    }

    const students = JSON.parse(fs.readFileSync('./db/classes/students.json'));
    const [currentStudent] = students.filter(student => student.studentName === studentName);

    if (!currentStudent) {
        res.send(JSON.stringify({ success: 'Operation Failed', text: 'The examination result could not be updated because the student is not longer registered.' }));
        return;
    }

    processResult(studentName, selectedSubjects, examinationYear, examinationTerm, examScores, currentStudent, vacationDate, resumptionDate, headComment);
    assignPositions(currentStudent.studentClass, examinationTerm, examinationYear);

    const resultData = JSON.parse(fs.readFileSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`));
    
    res.send(JSON.stringify({ success: 'Operation Successful', text: 'The result information have been updated successfully.', resultData }));
    //var newGrades = [];
//
    //if (!fs.existsSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`)) {
    //    res.send(JSON.stringify({ updated: false }));
    //} else {
    //    const students = JSON.parse(fs.readFileSync('./db/classes/students.json'));
    //    const [currentStudent] = students.filter(student => student.studentName === studentName);
//
    //    if (!currentStudent) {
    //        res.send(JSON.stringify({ updated: false }));
    //        return;
    //    }
//
    //    if (currentStudent.studentClass.includes('SSS')) {
    //        newGrades = gradeSenior(totalScores);
    //    } else {
    //        newGrades = gradeJunior(totalScores);
    //    }
//
    //    fs.writeFile(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`, 
    //        JSON.stringify({
    //            studentName,
    //            examinationYear,
    //            examinationTerm,
    //            vacationDate,
    //            resumptionDate,
    //            selectedSubjects,
    //            totalScores,
    //            testScores,
    //            examScores,
    //            grades: newGrades,
    //            average,
    //            total,
    //            headComment
    //        }, null, '\t'), (err) => {
    //        if (err)
    //            throw new Error('Failed to update the result.');
//
    //        assignPositions(currentStudent.studentClass, examinationTerm, examinationYear);
    //        res.send(JSON.stringify({ updated: true }));
    //    });
    //}
}

module.exports = { updateResult };