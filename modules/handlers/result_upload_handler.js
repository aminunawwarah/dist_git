const fs = require('fs');
const { assignPositions } = require('./results_position_assigner');
const { processResult } = require('./result_processor');

function saveResult(req, res) {
    const { 
        selectedSubjects,
        examinationYear, 
        examinationTerm,
        studentName, 
        examScores,
        vacationDate,
        resumptionDate,
        headComment
    } = req.body;

    fs.readFile('./db/classes/students.json', (err, content) => {
        if (err)
            throw new Error('The students.json file could not be read.');
        var students = JSON.parse(content);
        var [currentStudent] = students.filter(student => student.studentName === studentName);
        
        if (!currentStudent) {
            res.send(JSON.stringify( { found: false }));
        } else if (fs.existsSync(`./db/results/${studentName}`)) {
            if (fs.existsSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`))
                res.send(JSON.stringify({ exists: true }));
            else {
                processResult(studentName, selectedSubjects, examinationYear, examinationTerm, examScores, currentStudent, vacationDate, resumptionDate, headComment);
                assignPositions(currentStudent.studentClass, examinationTerm, examinationYear);
                res.send(JSON.stringify({ found: true, uploaded: true, exists: false }));
            }
        }
        else {
            fs.mkdir(`./db/results/${studentName}`, (err) => {
                if (err)
                    throw new Error('The directory could not be created.');
                processResult(studentName, selectedSubjects, examinationYear, examinationTerm, examScores, currentStudent, vacationDate, resumptionDate, headComment);
                assignPositions(currentStudent.studentClass, examinationTerm, examinationYear);
                res.send(JSON.stringify({ found: true, uploaded: true, exists: false }));
            });
        }
    });
}

module.exports = { saveResult };