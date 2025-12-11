const fs = require('fs');

function changeResultAccess(req, res) {
    const { accessOption } = req.body;
    var status = JSON.parse(fs.readFileSync('./db/temp/parents_srms_access.json'));
    var text = ''

    if (accessOption === 'Allow access') {
        status.allowAccess = true;
        text = 'Examination results access is granted to parents.';
    } else {
        status.allowAccess = false;
        text = 'Examination results are not accessible to parents.'
    }

    fs.writeFileSync('./db/temp/parents_srms_access.json', JSON.stringify(status, null, '\t'));
    res.send(JSON.stringify({ success: 'Result Access Updated', text }));
}

module.exports = { changeResultAccess };