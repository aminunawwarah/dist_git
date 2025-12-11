const fs = require('fs');

function updateStudentClass(req, res) {
    var { studentName, previousClass, newClass } = req.body;

    studentName = studentName.toLowerCase();

    if (!fs.existsSync(`./db/classes/${previousClass}/${studentName}`)) {
        res.send(JSON.stringify({ exists: false, updated: false }));
    } else if (fs.existsSync(`./db/classes/${newClass}/${studentName}`)) {
        res.send(JSON.stringify({ exists: true, updated: false }));
    } else {
        fs.readFile(`./db/classes/${previousClass}/${studentName}/student_information.json`, (err, content) => {
            if (err) {
                throw new Error('Could not read the student_information.json file.');
            }

            const studentInformation = JSON.parse(content);
            studentInformation.studentClass = newClass;

            fs.mkdir(`./db/classes/${newClass}/${studentName}`, (err) => {
                if (err) {
                    throw new Error('Could not create the directory.');
                }

                fs.writeFile(`./db/classes/${newClass}/${studentName}/student_information.json`, JSON.stringify(studentInformation, null, '\t'), (err) => {
                    if (err) {
                        throw new Error('Failed to create the file.');
                    }

                    updateParentInfo(studentInformation.parentName.toLowerCase(), studentName, newClass);
                    removeInfo(studentName, previousClass, newClass, res);
                });
            });
        });
    }
}

function updateParentInfo(parentName, studentName, newClass) {
    fs.readFile(`./db/users/parents/${parentName}/children.json`, (err, content) => {
        if (err) {
            throw new Error('Could not read the children.json file.');
        }

        const children = JSON.parse(content);

        for (var i = 0; i < children.length; i++) {
            if (children[i].studentName === studentName) {
                children[i].studentClass = newClass;
                break;
            }
        }

        fs.writeFile(`./db/users/parents/${parentName}/children.json`, JSON.stringify(children, null, '\t'), (err) => {
            if (err) {
                throw new Error('Could not update the children.json file.');
            }
        });
    });
}

function removeInfo(studentName, previousClass, newClass, res) {
    fs.unlinkSync(`./db/classes/${previousClass}/${studentName}/student_information.json`);
    fs.rmdirSync(`./db/classes/${previousClass}/${studentName}`);

    fs.readFile('./db/classes/students.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the student.json file');
        }

        const students = JSON.parse(content);

        for (var i = 0; i < students.length; i++) {
            if (students[i].studentName == studentName) {
                students[i].studentClass = newClass;
                break;
            }
        }

        fs.writeFile('./db/classes/students.json', JSON.stringify(students, null, '\t'), (err) => {
            if (err) {
                throw new Error('Could not update the students.json file.');
            }

            res.send(JSON.stringify({ exists: false, updated: true }));
        });
    });
}

module.exports = { updateStudentClass };