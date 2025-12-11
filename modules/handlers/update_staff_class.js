const fs = require('fs');

function staffUpdateClass(req, res) {
    var { staffName, newClass } = req.body;

    staffName = staffName.toLowerCase();
    
    if (!fs.existsSync(`./db/users/staff/${staffName}`)) {
        res.send(JSON.stringify({ updated: false }));
        return;
    }

    fs.readFile('./db/users/users.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the users.json file.');
        }

        const users = JSON.parse(content);

        for (var i = 0; i < users.length; i++) {
            if (users[i].username === staffName) {
                users[i].staffClass = newClass;
                break;
            }
        }

        fs.writeFileSync('./db/users/users.json', JSON.stringify(users, null, '\t'));

        fs.readFile(`./db/users/staff/${staffName}/user_information.json`, (err, content) => {
            if (err) {
                throw new Error('Could not read the user information file.');
            }

            const userInformation = JSON.parse(content);

            userInformation.staffClass = newClass;
            fs.writeFileSync(`./db/users/staff/${staffName}/user_information.json`, JSON.stringify(userInformation, null, '\t'));
            res.send(JSON.stringify({ updated: true }));
        });
    });
}

module.exports = { staffUpdateClass };