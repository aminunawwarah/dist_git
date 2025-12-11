const fs = require('fs');

function fetchResult(req, res) {
    const { studentName, examinationYear, examinationTerm } = req.body;

    if (!fs.existsSync(`./db/results/${studentName}`))
        res.send(JSON.stringify({ found: false }));
    else if (!fs.existsSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`))
        res.send(JSON.stringify({ found: false }));
    else {
        fs.readFile(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`, (err, content) => {
            if (err)
                throw new Error('Cannot read the result for the student.');
            const resultData = JSON.parse(content);
            res.send(JSON.stringify({ resultData, found: true }));
        });
    }
}

module.exports = { fetchResult };