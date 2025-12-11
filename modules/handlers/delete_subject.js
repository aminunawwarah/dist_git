const fs = require('fs');

function deleteSubject(req, res) {
    const { selectedSubject } = req.body;
    const subjects = JSON.parse(fs.readFileSync('./db/subjects/subjects.json'));
    const [subject] = subjects.filter(sub => sub === selectedSubject);

    if (!subject) {
        res.send(JSON.stringify({ success: 'Subject Unavailable', text: 'The subject you\'re trying to remove is unavailable.' }));
    }

    const records = fs.readdirSync('./db/subjects');

    for (var i = 0; i < records.length; i++) {
        var record = JSON.parse(fs.readFileSync(`./db/subjects/${records[i]}`));

        record = record.filter(rec => rec !== selectedSubject);
        fs.writeFileSync(`./db/subjects/${records[i]}`, JSON.stringify(record, null, '\t'));
    }

    res.send(JSON.stringify({ success: 'Subject Deleted', text: 'The subject has been deleted successfully.' }));
}

module.exports = { deleteSubject }; 