const fs = require('fs');

function updateParentInformation(req, res) {
    const { oldParentName, username, password, email, address, phone } = req.body;
    const users = JSON.parse(fs.readFileSync('./db/users/users.json'));
    const [user] = users.filter(user => user.username === oldParentName.toLowerCase());
    const [newName] = users.filter(user => user.username === username.toLowerCase());

    if (!user) {
        res.send(JSON.stringify({ success: 'User Unavailable', text: `The user with the name ${oldParentName} is not longer available.`, info: null }));
        return;
    }

    if (newName) {
        res.send(JSON.stringify({ success: 'Update Failed', text: `The username could not be updated because a user is bearing the username "${username}".`, info: null }));
        return;
    }

    const userInformation = JSON.parse(fs.readFileSync(`./db/users/parents/${oldParentName.toLowerCase()}/user_information.json`));
    const children = JSON.parse(fs.readFileSync(`./db/users/parents/${oldParentName.toLowerCase()}/children.json`));

    userInformation.username = username.toLowerCase() || userInformation.username;
    userInformation.password = password || userInformation.password;
    userInformation.email = email || userInformation.email;
    userInformation.phone = phone || userInformation.phone;
    userInformation.address = address || userInformation.address;

    for (var i = 0; i < users.length; i++) {
        if (users[i].username === oldParentName.toLowerCase()) {
            users[i].username = username.toLowerCase() || users[i].username;
            users[i].password = password || users[i].password;
            users[i].email = email || users[i].email;
            users[i].phone = phone || users[i].phone;
            users[i].address = address || users[i].address;
            break;
        }
    }

    if (username) {
        fs.renameSync(`./db/users/parents/${oldParentName.toLowerCase()}`, `./db/users/parents/${username.toLowerCase()}`);
        fs.writeFileSync(`./db/users/parents/${username.toLowerCase()}/user_information.json`, JSON.stringify(userInformation, null, '\t'));

        if (children.length > 0) {
            updateChildrenInformation(username, children);
        }
    } else {
        fs.writeFileSync(`./db/users/parents/${oldParentName.toLowerCase()}/user_information.json`, JSON.stringify(userInformation, null, '\t'));
    }

    fs.writeFileSync('./db/users/users.json', JSON.stringify(users, null, '\t'));
    res.send(JSON.stringify({ success: 'Information Updated', text: 'The parent information have been updated successfully.', info: userInformation }));
}

function updateChildrenInformation(username, children) {
    var studentNames = [];
    const students = JSON.parse(fs.readFileSync('./db/classes/students.json'));

    children.forEach(child => {
        child.parentName = username.toLowerCase();
    });

    for (var i = 0; i < children.length; i++) {
        studentNames[i] = { studentName: children[i].studentName, studentClass: children[i].studentClass };
    }

    for (var i = 0; i < studentNames.length; i++) {
       const { studentName } = studentNames[i];

       for (var j = 0; j < students.length; j++) {
           if (students[j].studentName === studentName) {
                students[j].parentName = username.toLowerCase();
           }
        }
    }
    
    for (var i = 0; i < studentNames.length; i++) {
       const student = JSON.parse(fs.readFileSync(`./db/classes/${studentNames[i].studentClass}/${studentNames[i].studentName}/student_information.json`));
    
       student.parentName = username.toLowerCase();
       fs.writeFileSync(`./db/classes/${studentNames[i].studentClass}/${studentNames[i].studentName}/student_information.json`, JSON.stringify(student, null, '\t'));
    
    }
    
    fs.writeFileSync('./db/classes/students.json', JSON.stringify(students, null, '\t'));
    fs.writeFileSync(`./db/users/parents/${username.toLowerCase()}/children.json`, JSON.stringify(children, null, '\t'));
}

module.exports = { updateParentInformation };