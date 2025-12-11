const fs = require('fs');

function updateAssessment(req, res) {
    const { resultData } = req.body;
    var { studentName, academicSession, academicTerm, assessmentType } = resultData;
    studentName = studentName.toLowerCase();

    if(!fs.existsSync(`./db/assessments/${studentName}/${studentName}_${academicTerm}_${academicSession}_${assessmentType}.json`)) {
        res.send(JSON.stringify({ updated: false }));
    } else {
        fs.writeFile(`./db/assessments/${studentName}/${studentName}_${academicTerm}_${academicSession}_${assessmentType}.json`, JSON.stringify(resultData, null, '\t'), (err) => {
            if (err) {
                throw new Error('Unable to write the assessment file.');
            }

            res.send(JSON.stringify({ updated: true, resultData }));
        })
    }
}

module.exports = { updateAssessment };