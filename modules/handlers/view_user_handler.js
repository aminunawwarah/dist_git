const fs = require('fs');

function viewUserInformation(req, res) {
    var { username } = req.body;

    username = username.toLowerCase();
    fs.readFile(`./db/users/users.json`, (err, content) => {
        if (err) {
            throw new Error('Could not read the users.json file.');
        }

        const users = JSON.parse(content);
        const [info] = users.filter(user => user.username === username);
        
        if (!info) {
            res.send(JSON.stringify({ found: false, info: null }));
        } else {
            res.send(JSON.stringify({ found: true, info }));
        }
    });
}

module.exports = { viewUserInformation };