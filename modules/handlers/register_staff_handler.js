const fs = require('fs');

function registerStaff(req, res) {
    var { username, email, password, phone, staffClass, address } = req.body;
    username = username.toLowerCase();

    if (fs.existsSync(`./db/users/staff/${username}`)) {
        res.send(JSON.stringify({ exists: true, done: false }));
        return;
    }

    fs.readFile('./db/users/users.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the users.json file.');
        }

        const type = 'staff';
        const users = JSON.parse(content);
        users[users.length] = { username, email, password, phone, staffClass, address, type };

        fs.writeFile('./db/users/users.json', JSON.stringify(users, null, '\t'), (err) => {
            if (err) {
                throw new Error('Could not update the users.json file.');
            }

            makeStaffDirectory(username, res);
        });
    });
}

function makeStaffDirectory(staffName, res) {
    fs.mkdir(`./db/users/staff/${staffName}`, (err) => {
        if (err) {
            throw new Error('Could not create the directory.');
        }

        fs.readFile('./db/users/users.json', (err, content) => {
            if (err) {
                throw new Error('Could not read the users.json file.');
            }

            const users = JSON.parse(content);
            const [currentUser] = users.filter(user => user.username === staffName);

            fs.writeFileSync(`./db/users/staff/${staffName}/user_information.json`, JSON.stringify(currentUser, null, '\t'));
            fs.writeFileSync(`./db/users/staff/${staffName}/messages.json`, '[]');
            res.send(JSON.stringify({ exists: false, done: true }));
        });
    });
}

module.exports = { registerStaff };