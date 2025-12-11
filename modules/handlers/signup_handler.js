const fs = require('fs');

function addNewUser(req, res) {
    var { username, password, email, number, address } = req.body;
    const type = 'parents';

    username = username.toLowerCase();
    fs.readFile('./db/users/users.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the users.json file.');
        }

        const users = JSON.parse(content);
        const [currentUser] = users.filter(user => user.username === username);

        if (currentUser) {
            res.send({ exists: true, done: false });
        } else {
            users[users.length] = { username, password, email, phone: number, address, type };
            fs.writeFile('./db/users/users.json', JSON.stringify(users, null, '\t'), (err) => {
                if (err) {
                    throw new Error('Could not update the users.json file.');
                }

                fs.mkdir(`./db/users/parents/${username}`, (err) => {
                    if (err) {
                        throw new Error('Could not create the user directory.');
                    }

                    fs.writeFileSync(`./db/users/parents/${username}/children.json`, '[]');
                    fs.writeFileSync(`./db/users/parents/${username}/messages.json`, '[]');
                    fs.writeFileSync(`./db/users/parents/${username}/user_information.json`, JSON.stringify({ username, password, email, phone: number, address, type }, null, '\t'));
                    res.send(JSON.stringify({ exists: false, done: true }));
                });
            });
        }
    });
}

module.exports = { addNewUser };