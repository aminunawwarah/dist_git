const fs = require('fs');

function getClassInfo(req, res) {
    const { selectedClass } = req.body;

    if (!fs.existsSync(`./db/classes/${selectedClass}`)) {
        res.send(JSON.stringify({ found: false, info: null }));
        return;
    }

    fs.readFile('./db/classes/students.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the students.json file.');
        }

        const students = JSON.parse(content);
        const classStudents = students.filter(student => student.studentClass === selectedClass);

        if (classStudents.length < 1) {
            res.send(JSON.stringify({ found: false, info: null }));
        } else {
            res.send(JSON.stringify({ found: true, info: classStudents }));
        }
    });
}

module.exports = { getClassInfo };