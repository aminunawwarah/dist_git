const fs = require('fs');

function removeStudent(req, res) {
    var { studentName, studentClass, studentParent } = req.body;
    
    studentName = studentName.toLowerCase();
    studentParent = studentParent.toLowerCase();

    if (!fs.existsSync(`./db/classes/${studentClass}/${studentName}`)) {
        res.send(JSON.stringify({ exists: false, done: false }));
    } else if (!fs.existsSync(`./db/users/parents/${studentParent}`)) {
        res.send(JSON.stringify({ exists: false, done: false }));
    } else {
        fs.readFile(`./db/users/parents/${studentParent}/children.json`, (err, content) => {
            if (err) {
                throw new Error('Could not read the children.json file.');
            }

            var children = JSON.parse(content);

            children = children.filter(child => child.studentName !== studentName);

            fs.writeFile(`./db/users/parents/${studentParent}/children.json`, JSON.stringify(children, null, '\t'), (err) => {
                if (err) {
                    throw new Error('Could not update the children.json file.');
                }

                unregisterStudent(studentName, studentClass, res);
            });
        });
    }
}

function unregisterStudent(studentName, studentClass, res) {
    const files = fs.readdirSync(`./db/classes/${studentClass}/${studentName}`);

    for (var i = 0; i < files.length; i++) {
        fs.unlinkSync(`./db/classes/${studentClass}/${studentName}/${files[i]}`);
    }

    fs.rmdirSync(`./db/classes/${studentClass}/${studentName}`);
    fs.readFile('./db/classes/students.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the students.json file.');
        }

        var students = JSON.parse(content);
        students = students.filter(student => student.studentName !== studentName);

        fs.writeFile('./db/classes/students.json', JSON.stringify(students, null, '\t'), (err) => {
            if (err) {
                throw new Error('Could not update the students.json file.');
            }

            res.send(JSON.stringify({ exists: true, done: true }));
        });
    });
}

module.exports = { removeStudent };