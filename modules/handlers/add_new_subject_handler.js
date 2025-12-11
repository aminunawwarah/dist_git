const fs = require('fs');

function addNewSubject(req, res) {
    const { subjectTitle } = req.body;
    const allSubjects = JSON.parse(fs.readFileSync('./db/subjects/subjects.json'));
    const [subject] = allSubjects.filter(sub => sub === subjectTitle);

    if (subject) {
        res.send(JSON.stringify({ success: 'Operation Failed', text: 'The new subject was not added because it is already available in the subjects record.' }));
        return;
    }

    allSubjects[allSubjects.length] = subjectTitle;

    fs.writeFileSync('./db/subjects/subjects.json', JSON.stringify(allSubjects.sort(), null, '\t'));
    res.send(JSON.stringify({ success: 'Operation Successful', text: 'The new subject has been added successfully.' }));
}

module.exports = { addNewSubject };