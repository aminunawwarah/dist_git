const fs = require('fs');

function deleteAssessment(req, res) {
    var { studentName, session, term, type } = req.body;

    studentName = studentName.toLowerCase();

    if (!fs.existsSync(`./db/assessments/${studentName}/${studentName}_${term}_${session}_${type}.json`)) {
        res.send(JSON.stringify({ deleted: false }));
        return;
    }

    fs.unlinkSync(`./db/assessments/${studentName}/${studentName}_${term}_${session}_${type}.json`);
    const dirFiles = fs.readdirSync(`./db/assessments/${studentName}`);

    if (dirFiles.length < 1) {
        fs.rmdirSync(`./db/assessments/${studentName}`);
    }

    res.send(JSON.stringify({ deleted: true }));
}

module.exports = { deleteAssessment };