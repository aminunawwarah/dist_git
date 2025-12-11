const fs = require('fs');

function fetchSchoolFees(req, res) {
    const { term, session } = req.body;
    var record = [];
    var students = [];
    var information = [];

    if (!fs.existsSync(`./db/finance/${session}/${term}/records.json`)) {
        res.send(JSON.stringify({ exists: false, record: null }));
        return;
    }

    record = JSON.parse(fs.readFileSync(`./db/finance/${session}/${term}/records.json`));

    if (record.length < 1) {
        res.send(JSON.stringify({ exists: false, record: null }));
        return;
    }

    record = record.filter(rec => rec.purpose === 'School Fees Payment');

    for (var i = 0; i < record.length; i++) {
        students[i] = record[i].studentName;
    }

    students = removeDuplicates(students);
    
    for (var i = 0; i < students.length; i++) {
        var studentRecord = record.filter(rec => rec.studentName === students[i]);
        var totalAmount = 0;

        for (var j = 0; j < studentRecord.length; j++) {
            totalAmount += studentRecord[j].amount;
        }

        information[i] = { studentName: students[i], parentName: record[i].parentName, amount: totalAmount };
    }

    res.send(JSON.stringify({ exists: true, record: information }));
}

function removeDuplicates(arr) {
    var filtered = [];
    var index = 0;

    for (var i = 0; i < arr.length; i++) {
        if (!filtered.some(item => item === arr[i])) {
            filtered[index] = arr[i];
            index++;
        }
    }

    return filtered;
}

module.exports = { fetchSchoolFees };