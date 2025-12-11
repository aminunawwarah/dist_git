const fs = require('fs');

function sendMessage(req, res) {
    var { reciepientName, message, type } = req.body;

    reciepientName = reciepientName.toLowerCase();
    type = type.toLowerCase();
    
    if (fs.existsSync(`./db/users/${type}/${reciepientName}`)) {
        fs.readFile(`./db/users/${type}/${reciepientName}/messages.json`, (err, content) => {
            if (err)
                throw new Error("Failed to read the recipient's messages.json file.");
            else {
                var messages = JSON.parse(content);
                messages.unshift({ message, date: (new Date()).toDateString() });

                if (messages.length > 10) {
                    var temMessages = [];
                    for(var i = 0; i < 10; i++) {
                        temMessages[i] = messages[i];
                    }

                    messages = [...temMessages];
                }

                fs.writeFile(`./db/users/${type}/${reciepientName}/messages.json`, JSON.stringify(
                    messages, null, '\t'), (err) => {
                    if (err)
                        throw new Error('Failed to write the new message.');
                    else
                        res.send({ sent: true });
                });
            }
        });
    } else {
        res.send(JSON.stringify({ sent: false }));
    }
}

module.exports = { sendMessage };