const fs = require('fs');

function settleTransaction(req, res) {
    const {
        amount, 
        session, 
        term, 
        date, 
        purpose, 
        mode
    } = req.body;

    submitTransaction(Number(amount), session, term, date, purpose, mode, res);
}

function submitTransaction(amount, session, term, date, purpose, mode, res) {
    if (!fs.existsSync(`./db/finance/${session}`)) {
        fs.mkdirSync(`./db/finance/${session}`);
        fs.mkdirSync(`./db/finance/${session}/First Term`);
        fs.mkdirSync(`./db/finance/${session}/Second Term`);
        fs.mkdirSync(`./db/finance/${session}/Third Term`);

        fs.writeFileSync(`./db/finance/${session}/First Term/records.json`, '[\n]');
        fs.writeFileSync(`./db/finance/${session}/Second Term/records.json`, '[\n]');
        fs.writeFileSync(`./db/finance/${session}/Third Term/records.json`, '[\n]');
    }
    
    fs.readFile(`./db/finance/${session}/${term}/records.json`, (err, content) => {
        if (err) {
            throw new Error('Could not read the records.json file.');
        }

        var records = JSON.parse(content);

        records[records.length] = { amount, session, term, mode, date, purpose };
        fs.writeFile(`./db/finance/${session}/${term}/records.json`, JSON.stringify(records, null, '\t'), (err) => {
            if (err) {
                throw new Error('Could not write the records.json file');
            }
    
            res.send(JSON.stringify({ done: true }));
        });
    });
}


module.exports = { settleTransaction };