const fs = require('fs');

function viewStudentInformation(req, res) {
    var { studentName } = req.body;
    studentName = studentName.toLowerCase();

    fs.readFile('./db/classes/students.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the students.json file.');
        }

        const students = JSON.parse(content);
        const [currentStudent] = students.filter(student => student.studentName === studentName);

        if (!currentStudent) {
            res.send(JSON.stringify({ found: false, currentStudent }));
        } else {
            res.send(JSON.stringify({ found: true, currentStudent }));
        }
    })
}

module.exports = { viewStudentInformation }