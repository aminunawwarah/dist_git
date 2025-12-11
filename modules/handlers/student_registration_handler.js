const fs = require('fs');

function registerStudent(req, res) {
    var { studentName, studentClass, parentName, admissionDate } = req.body;
    const students = JSON.parse(fs.readFileSync('./db/classes/students.json'));
    const [currentStudent] = students.filter(student => student.studentName === studentName);

    studentName = studentName.toLowerCase();
    parentName = parentName.toLowerCase();

    if (!fs.existsSync(`./db/users/parents/${parentName}`))
        res.send(JSON.stringify({ studentExists: false, parentExists: false, done: false }));
    else {
        if (fs.existsSync(`./db/classes/${studentClass}/${studentName}`) || (currentStudent))
            res.send(JSON.stringify({ studentExists: true, parentExists: true, done: false }));
        else {
            fs.mkdir(`./db/classes/${studentClass}/${studentName}`, (err) => {
                if (err)
                    throw new Error('Failed to create the directory for the student.');
                else {
                    fs.writeFile(`./db/classes/${studentClass}/${studentName}/student_information.json`, JSON.stringify({
                        studentName, studentClass, parentName, admissionDate
                    }, null, '\t'), (err) => {
                        if (err)
                            throw new Error('Failed to create the student_information.json file.');
                        else {
                            fs.readFile(`./db/users/parents/${parentName}/children.json`, (err, content) => {
                                if (err)
                                    throw new Error('Failed to read the children.json file.')
                                else {
                                    var children = JSON.parse(content);
                                    children[children.length] = { 
                                        studentName, 
                                        studentClass, 
                                        parentName,
                                        admissionDate
                                    };
                                    fs.writeFile(`./db/users/parents/${parentName}/children.json`, JSON.stringify(children,
                                        null, '\t'), (err) => {
                                            if (err)
                                                throw new Error('Failed to update the children.json file.');
                                            else
                                                res.send(JSON.stringify({ studentExists: false, parentExists: true, done: true }));
                                    });
                                    fs.readFile('./db/classes/students.json', (err, content) => {
                                        if (err)
                                            throw new Error('Could not read the students.json file.');
                                        var allStudents = JSON.parse(content);
                                        allStudents[allStudents.length] = {
                                            studentName, 
                                            studentClass, 
                                            parentName, 
                                            admissionDate
                                        }
                                        fs.writeFile('./db/classes/students.json', JSON.stringify(allStudents, null, '\t'), (err) => {
                                            if (err)
                                                throw new Error('Failed to write to the students.json file.');
                                        });
                                    });
                                }
                            }); 
                        }
                    });
                }
            });
        }
    }
}

module.exports = { registerStudent };