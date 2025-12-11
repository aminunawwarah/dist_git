const fs = require('fs');

function fetchRecord(req, res) {
    const { term, session, type } = req.body;

    if (!fs.existsSync(`./db/finance/${session}`)) {
        res.send(JSON.stringify({ exists: false, record: null }));
    } else {
        fs.readFile(`./db/finance/${session}/${term}/records.json`, (err, content) => {
            if (err) {
                throw new Error('Could the records.json file.');
            }

            const records = JSON.parse(content);
            const schoolFeesRecord = records.filter(record => record.purpose === 'School Fees Payment');
            const expensesRecord = records.filter(record => record.purpose !== 'School Fees Payment');

            if (records.length < 1) {
                res.send(JSON.stringify({ exists: false, record: null }));
            } else {
                switch (type) {
                    case 'All':
                        res.send(JSON.stringify({ exists: true, record: records }));
                        break;
                    case 'School Fees Payment':
                        res.send(JSON.stringify({ exists: true, record: schoolFeesRecord }));
                        break;
                    case 'Expenses':
                        res.send(JSON.stringify({ exists: true, record: expensesRecord }));
                        console.log(expensesRecord)
                        break;
                    default:
                        res.send(JSON.stringify({ exists: true, record: records }));
                }
            }
        });
    }
}

module.exports = { fetchRecord };