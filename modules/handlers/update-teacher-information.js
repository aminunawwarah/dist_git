const fs = require('fs');

function updateTeacherInformation(req, res) {
    const { oldTeacherName, username, password, email, phone, address, staffClass } = req.body;
    const users = JSON.parse(fs.readFileSync('./db/users/users.json'));
    const [user] = users.filter(user => user.username === oldTeacherName);
    const [newName] = users.filter(user => user.username === username.toLowerCase());

    if (!user) {
        res.send(JSON.stringify({ success: 'User Unavailable', text: `The teacher with the name ${oldTeacherName} is not available.`, info: null }));
        return;
    }

    if (newName) {
        res.send(JSON.stringify({ success: 'Update Failed', text: `The username could not be updated because a user is bearing the username "${username}".`, info: null }));
        return;
    }

    const userInformation = JSON.parse(fs.readFileSync(`./db/users/staff/${oldTeacherName.toLowerCase()}/user_information.json`));

    userInformation.username = username || oldTeacherName;
    userInformation.password = password || userInformation.password;
    userInformation.address = address || userInformation.address;
    userInformation.phone = phone || userInformation.phone;
    userInformation.email = email || userInformation.phone;
    userInformation.staffClass = staffClass || userInformation.staffClass;

    for (var i = 0; i < users.length; i++) {
        if (users[i].username === oldTeacherName.toLowerCase()) {
            users[i].username = username || oldTeacherName;
            users[i].password = password || users[i].password;
            users[i].phone = phone || users[i].phone;
            users[i].address = address || users[i].address;
            users[i].email = email || users[i].email;
            users[i].staffClass = staffClass || users[i].staffClass;
            break;
        }
    }

    if (username) {
        fs.renameSync(`./db/users/staff/${oldTeacherName}`, `./db/users/staff/${username.toLowerCase()}`);
        fs.writeFileSync(`./db/users/staff/${username.toLowerCase()}/user_information.json`, JSON.stringify(userInformation, null, '\t'));
    } else {
        fs.writeFileSync(`./db/users/staff/${oldTeacherName}/user_information.json`, JSON.stringify(userInformation, null, '\t'));
    }

    fs.writeFileSync('./db/users/users.json', JSON.stringify(users, null, '\t'));
    res.send(JSON.stringify({ success: 'Information Updated', text: 'The information for the teacher have been updated successfully.', info: userInformation }));
}

module.exports = { updateTeacherInformation };