const fs = require('fs');

function sendResults(req, res) {
    const { studentName, examinationYear, examinationTerm } = req.body;

    if(!fs.existsSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`)) {
        res.send(JSON.stringify({ submitted: false, resultData: null }));
        return;
    }

    const currentStudentResult = JSON.parse(fs.readFileSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`));

    res.send(JSON.stringify({ submitted: true, resultData: currentStudentResult }));
}

module.exports = { sendResults }