const fs = require('fs');

function updateClassSubjects(req, res) {
    const { selectedClass, operationType, selectedSubjects } = req.body;

    if (!subjectExists(selectedSubjects).status) {
        const { unavailableSubject } = subjectExists(selectedSubjects);
        res.send(JSON.stringify({ success: 'Operation Unsuccessful', text: `The operation could not be completed because ${unavailableSubject} is unavailable.` }));
        
        return;
    }

    if (operationType === 'Add as new subjects') {
        addSubjects(selectedClass, selectedSubjects, res);
    } else {
        replaceSubjects(selectedClass, selectedSubjects, res);
    }
}

function addSubjects(selectedClass, selectedSubjects, res) {
    const classSubjects = JSON.parse(fs.readFileSync(`./db/subjects/${selectedClass}.json`));
    
    for (var i = 0; i < selectedSubjects.length; i++) {
        const currentSubject = selectedSubjects[i];
        const [subject] = classSubjects.filter(sub => sub === currentSubject);

        if (!subject) {
            classSubjects[classSubjects.length] = currentSubject;
        }
    }

    fs.writeFileSync(`./db/subjects/${selectedClass}.json`, JSON.stringify(classSubjects.sort(), null, '\t'));
    res.send(JSON.stringify({ success: 'Subjects Updated', text: 'The class subjects have been updated successfully.' }));
}

function replaceSubjects(selectedClass, selectedSubjects, res) {
    fs.writeFileSync(`./db/subjects/${selectedClass}.json`, JSON.stringify(selectedSubjects, null, '\t'));
    res.send(JSON.stringify({ success: 'Operation Successful', text: 'The class subjects have been replaced with the new selection.' }));
}

function subjectExists(selectedSubjects) {
    const subjects = JSON.parse(fs.readFileSync('./db/subjects/subjects.json'));

    for (var i = 0; i < selectedSubjects.length; i++) {
        const currentSubject = selectedSubjects[i];
        const [subject] = subjects.filter(sub => sub === currentSubject);

        if (!subject) {
            return { unavailableSubject: currentSubject, status: false };
        }
    }

    return { status: true };
}

module.exports = { updateClassSubjects };