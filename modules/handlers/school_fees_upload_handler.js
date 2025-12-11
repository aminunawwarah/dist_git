const fs = require('fs');

function submitSchoolFee(req, res) {
    const fileName = req.file.originalname;

    fs.rename(`./rsc/submissions/calendar/${req.file.filename}`, `./rsc/submissions/calendar/${fileName}`, (err) => {
        if (err) {
            res.send(JSON.stringify({ uploaded: false }));
            throw new Error('Could not rename the file.');
        }

        res.send(JSON.stringify({ uploaded: true }));
    });
}

module.exports = { submitSchoolFee };