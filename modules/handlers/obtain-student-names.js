const fs = require('fs');

function obtainStudentNames(req, res) {
    const { selectedClass } = req.body;
    const studentNames = fs.readdirSync(`./db/classes/${selectedClass}`);
    const subjects = JSON.parse(fs.readFileSync(`./db/subjects/${selectedClass}.json`));

    res.send(JSON.stringify({ studentNames, subjects: subjects.sort() }));
}

module.exports = { obtainStudentNames };