const fs = require('fs');

function fetchAssessment(req, res) {
    const {
        studentName,
        term,
        year,
        type
    } = req.body

    if (!fs.existsSync(`./db/assessments/${studentName}/${studentName}_${term}_${year}_${type}.json`)) {
        res.send(JSON.stringify({ data: null }));
    } else {
        const data = JSON.parse(fs.readFileSync(`./db/assessments/${studentName}/${studentName}_${term}_${year}_${type}.json`));

        res.send(JSON.stringify({ data }));
    }
}

module.exports = { fetchAssessment };