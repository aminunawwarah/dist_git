const fs = require('fs');

function viewClassSubjects(req, res) {
    const { selectedClass } = req.body;
    const classSubjects = JSON.parse(fs.readFileSync(`./db/subjects/${selectedClass}.json`));

    if (classSubjects.length < 1) {
        res.send(JSON.stringify({ success: 'Subjects Unavailable', text: 'The subjects for the selected class are unavailable.', classSubjects: null }));
        return;
    }

    res.send(JSON.stringify({ success: '', text: '', classSubjects }));
}

module.exports = { viewClassSubjects };