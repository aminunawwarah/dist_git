const fs = require('fs');

function deleteResult(req, res) {
    const { studentName, examinationTerm, examinationYear } = req.body;

    if (!fs.existsSync(`./db/results/${studentName}`)) {
        res.send(JSON.stringify({ deleted: false }));
        return;
    }

    if (!fs.existsSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`))
        res.send(JSON.stringify({ deleted: false }));
    else {
        fs.unlinkSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`);
        var files = fs.readdirSync(`./db/results/${studentName}`);

        if (files.length === 0) {
            fs.rmdirSync(`./db/results/${studentName}`);
        }

        res.send(JSON.stringify({ deleted: true }));
    }
}

module.exports = { deleteResult };