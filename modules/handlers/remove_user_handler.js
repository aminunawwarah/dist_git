const fs = require('fs');

function removeUser(req, res) {
    var { username, option } = req.body;
    username = username.toLowerCase();
    option = option.toLowerCase();

    if (option === 'parents') {
        removeParent(username, res);
    } else {
        unregisterStaff(username, res);
    }
}

function removeParent(username, res) {
    if (!fs.existsSync(`./db/users/parents/${username}`)) {
        res.send(JSON.stringify({ removed: false }));
        return;
    }
    
    removeChildren(username);
    unregisterUser(username, res);
}

function removeChildren(username) {
    fs.readFile('./db/classes/students.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the students.json file.')
        }

        var students = JSON.parse(content);
        const children = students.filter(student => student.parentName === username);

        for (var i = 0; i < children.length; i++) {
            const files = fs.readdirSync(`./db/classes/${children[i].studentClass}/${children[i].studentName}`);

            for (var j = 0; j < files.length; j++) {
                fs.unlinkSync(`./db/classes/${children[i].studentClass}/${children[i].studentName}/${files[j]}`);
            }

            fs.rmdirSync(`./db/classes/${children[i].studentClass}/${children[i].studentName}`);
        }

        students = students.filter(student => student.parentName !== username);
        fs.writeFileSync('./db/classes/students.json', JSON.stringify(students, null, '\t'));
    });
}

function unregisterUser(username, res) {
    var directoryFiles = fs.readdirSync(`./db/users/parents/${username}`);

    for (var i = 0; i < directoryFiles.length; i++) {
        fs.unlinkSync(`./db/users/parents/${username}/${directoryFiles[i]}`);
    }

    fs.rmdir(`./db/users/parents/${username}`, (err) => {
        if (err) {
            throw new Error('Could not remove the directory.');
        }
    })

    fs.readFile('./db/users/users.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the users.json file.');
        }

        const users = JSON.parse(content);
        const newUsers = users.filter(user => user.username !== username);

        fs.writeFileSync('./db/users/users.json', JSON.stringify(newUsers, null, '\t'));
        res.send(JSON.stringify({ removed: true }));
    });
}

function unregisterStaff(username, res) {
    if (!fs.existsSync(`./db/users/staff/${username}`)) {
        res.send(JSON.stringify({ removed: false }));
        return;
    }

    var directoryFiles = fs.readdirSync(`./db/users/staff/${username}`);

    for (var i = 0; i < directoryFiles.length; i++) {
        fs.unlinkSync(`./db/users/staff/${username}/${directoryFiles[i]}`);
    }

    fs.rmdir(`./db/users/staff/${username}`, (err) => {
        if (err) {
            throw new Error('Could not remove the directory.');
        }
    })

    fs.readFile('./db/users/users.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the users.json file.');
        }

        const users = JSON.parse(content);
        const newUsers = users.filter(user => user.username !== username);

        fs.writeFileSync('./db/users/users.json', JSON.stringify(newUsers, null, '\t'));
        res.send(JSON.stringify({ removed: true }));
    });
}

module.exports = { removeUser }