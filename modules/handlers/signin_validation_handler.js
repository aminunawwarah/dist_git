const fs = require('fs');

function validateSignin(req, res) {
    var { username, password } = req.body;

    username = username.toLowerCase();
    fs.readFile('./db/users/users.json', (err, content) => {
        if (err) {
            throw new Error('Cannot read the users.json file.');
        }

        const users = JSON.parse(content);
        const [currentUser] = users.filter(user => user.username === username);

        if ((!currentUser) || (currentUser.password !== password)) {
            res.send(JSON.stringify({ valid: false }));
        } else {
            res.send(JSON.stringify({ valid: true }));
        }
    });
}

module.exports = { validateSignin };