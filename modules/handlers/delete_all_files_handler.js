const fs = require('fs');

function deleteAllFiles(res) {
    const files = fs.readdirSync('./rsc/submissions/questions');

    if (files.length < 1) {
        res.send(JSON.stringify({ deleted: false }));
        return;
    }

    for (var i = 0; i < files.length; i++) {
        fs.unlinkSync(`./rsc/submissions/questions/${files[i]}`);
    }

    res.send(JSON.stringify({ deleted: true }));
}

module.exports = { deleteAllFiles };