const fs = require('fs');

function submitAssessment(req, res) {
    var {
        studentName,
        academicSession,
        academicTerm,
        assessmentType
    } = req.body;

    studentName = studentName.toLowerCase();

    if (fs.existsSync(`./db/assessments/${studentName}/${studentName}_${academicTerm}_${academicSession}_${assessmentType}.json`)) {
        res.send(JSON.stringify({ submitted: false }));
        return;
    }

    if (!fs.existsSync(`./db/assessments/${studentName}`)) {
        fs.mkdirSync(`./db/assessments/${studentName}`);
    }

    fs.writeFile(`./db/assessments/${studentName}/${studentName}_${academicTerm}_${academicSession}_${assessmentType}.json`, JSON.stringify(req.body, null, '\t'), (err) => {
        if (err) {
            throw new Error('Unable to write the record.');
        }

        res.send(JSON.stringify({ submitted: true }));
    });
}

module.exports = { submitAssessment };