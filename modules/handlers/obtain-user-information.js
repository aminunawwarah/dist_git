const fs = require('fs');

function obtainUserInformation(req, res) {
    const { username } = req.body;
    const users = JSON.parse(fs.readFileSync('./db/users/users.json'));
    const [info] = users.filter(user => user.username === username);

    if (!info) {
        res.send(JSON.stringify({ success: 'User Unavailable', text: `It seems that the user with the name ${username} is no longer available.`, info: null }));
        return;
    }

    res.send(JSON.stringify({ text: '', success: '', info }));
}

module.exports = { obtainUserInformation };