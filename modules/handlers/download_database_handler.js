const fs = require('fs');
const zipDirectory = require('zip-dir');

function downloadDatabase(res) {
    zipDirectory('./db', { saveTo: './rsc/submissions/database/database.zip' }, (err) => {
        if (err) {
            throw new Error('The operation has failed.');
        }

        res.send(JSON.stringify({ created: true, link: './submissions/database/database.zip' }));
    })
}

module.exports = { downloadDatabase };