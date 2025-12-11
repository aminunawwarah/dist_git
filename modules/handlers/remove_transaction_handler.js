const fs = require('fs');

function removeTransactionRecord(req, res) {
    const { purpose } = req.body;

    if ((purpose === 'School Fees Payment') && (req.body.parentName) && (req.body.studentName)) {
        removeSchoolFeesRecord(req, res);
    } else {
        removeExpenseRecord(req, res);
    }
}

function removeSchoolFeesRecord(req, res) {
    const {
        amount,
		session,
        mode,
		term,
        date,
		parentName,
		studentName
    } = req.body;

    var index = 0;
    var filteredRecords = [];
    const receipts = JSON.parse(fs.readFileSync(`./db/users/parents/${parentName}/${session}_${term}_receipts.json`));
    const records = JSON.parse(fs.readFileSync(`./db/finance/${session}/${term}/records.json`));
    const [studentRecord] = records.filter(record => (record.amount === amount) &&
        (record.session === session) &&
        (record.term === term) &&
        (record.mode === mode) &&
        (record.date === date) &&
        (record.parentName === parentName) &&
        (record.studentName === studentName));

    if (!studentRecord) {
        res.send(JSON.stringify({ deleted: false }));
        return;
    }

    for (var i = 0; i < receipts.length; i++) {
        if (receipts[i].studentName === studentName) {
            receipts[i].paymentMade -= amount;
            break;
        }
    }

    for (var i = 0; i < records.length; i++) {
        if ((records[i].amount === amount) &&
            (records[i].session === session) &&
            (records[i].term === term) &&
            (records[i].mode === mode) &&
            (records[i].date === date) &&
            (records[i].parentName === parentName) &&
            (records[i].studentName === studentName)) {
                continue;
        } else {
            filteredRecords[index] = records[i];
            index++;
        }
    }

    fs.writeFileSync(`./db/users/parents/${parentName}/${session}_${term}_receipts.json`, JSON.stringify(receipts, null, '\t'));
    fs.writeFileSync(`./db/finance/${session}/${term}/records.json`, JSON.stringify(filteredRecords, null, '\t'));
    res.send(JSON.stringify({ deleted: true }));
}   

function removeExpenseRecord(req, res) {
    const {
        amount,
	    session,
	    term,
	    mode,
	    date,
	    purpose
    } = req.body;

    const records = JSON.parse(fs.readFileSync(`./db/finance/${session}/${term}/records.json`));
    const [currentRecord] = records.filter(record => (record.amount === amount) &&
        (record.session === session) &&
        (record.purpose === purpose) &&
        (record.term === term) &&
        (record.mode === mode) &&
        (record.date === date));
    const filteredRecords = [];
    var index = 0;

    if (!currentRecord) {
        res.send(JSON.stringify({ deleted: false }));
        return;
    }

    for (var i = 0; i < records.length; i++) {
        if ((records[i].amount === amount) &&
            (records[i].session === session) &&
            (records[i].purpose === purpose) &&
            (records[i].term === term) &&
            (records[i].mode === mode) &&
            (records[i].date === date)) {
                continue;
        } else {
            filteredRecords[index] = records[i];
            index++;
        }
    }

    fs.writeFileSync(`./db/finance/${session}/${term}/records.json`, JSON.stringify(filteredRecords, null, '\t'));
    res.send(JSON.stringify({ deleted: true }));
}

module.exports = { removeTransactionRecord };