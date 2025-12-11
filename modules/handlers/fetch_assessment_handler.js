const fs = require('fs');

function fetchAssessment(req, res) {
    var { studentName, assessmentTerm, assessmentSession, assessmentType } = req.body;

    studentName = studentName.toLowerCase();

    if (!fs.existsSync(`./db/assessments/${studentName}/${studentName}_${assessmentTerm}_${assessmentSession}_${assessmentType}.json`)) {
        res.send(JSON.stringify({ assessmentInformation: null }));
        return;
    }

    fs.readFile(`./db/assessments/${studentName}/${studentName}_${assessmentTerm}_${assessmentSession}_${assessmentType}.json`, (err, content) => {
        if (err) {
            throw new Error('Could not read the json file.');
        }

        const assessmentInformation = JSON.parse(content);
        
        res.send(JSON.stringify({ assessmentInformation }));
    });
}

module.exports = { fetchAssessment };