const fs = require('fs');
const { replaceSpaces } = require('./questions_upload_handler');

function uploadProject(req, res) {
    if (fs.existsSync(`./rsc/submissions/projects/${req.file.originalname}`)) {
        res.send(JSON.stringify({ uploaded: false }));
    } else {
        const fileName = replaceSpaces(req.file.originalname);
        fs.renameSync(`./rsc/submissions/projects/${req.file.filename}`, `./rsc/submissions/projects/${fileName}`);
        res.send(JSON.stringify({ uploaded: true }));
    }
}

module.exports = { uploadProject };