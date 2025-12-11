const fs = require('fs');

function uploadQuestions(req, res) {
    const fileName = req.file.originalname;
    const modifiedName = replaceSpaces(fileName);

    if (fs.existsSync(`./rsc/submissions/questions/${modifiedName}`)) {
        fs.unlinkSync(`./rsc/submissions/questions/${req.file.filename}`)
        res.send(JSON.stringify({ uploaded: false }));
    } else {

        fs.rename(`./rsc/submissions/questions/${req.file.filename}`, `./rsc/submissions/questions/${modifiedName}`, (err) => {
            if (err) {
                res.send(JSON.stringify({ uploaded: false }));
            }
    
            res.send(JSON.stringify({ uploaded: true }));
        });
    }
}

function replaceSpaces(fileName) {
    var newFileName = '';

    for (var i = 0; i < fileName.length; i++) {
        if (fileName[i] === ' ') {
            newFileName += '_';
        } else {
            newFileName += fileName[i];
        }
    }

    return newFileName;
}

module.exports = { uploadQuestions, replaceSpaces };