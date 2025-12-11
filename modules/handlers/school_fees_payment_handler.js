const fs = require('fs');

function makeSchoolFeesPayment(req, res) {
    var purpose = 'School Fees Payment';
    var { studentName, 
        parentName,
        date,
        paymentAmount, 
        paymentMode,
        paymentStatus, 
        paymentSession, 
        paymentTerm } = req.body;

    studentName = studentName.toLowerCase();
    parentName = parentName.toLowerCase();
    paymentAmount = Number(paymentAmount);

    if (!fs.existsSync(`./db/users/parents/${parentName}`)) {
        res.send(JSON.stringify({ done: false }));
        return;
    }

    if (!fs.existsSync(`./db/users/parents/${parentName}/${paymentSession}_${paymentTerm}_receipts.json`)) {
        const children = JSON.parse(fs.readFileSync(`./db/users/parents/${parentName}/children.json`));
        fs.writeFileSync(`./db/users/parents/${parentName}/${paymentSession}_${paymentTerm}_receipts.json`, '[]');

        for (var i = 0; i < children.length; i++) {
            const fileContent = JSON.parse(fs.readFileSync(`./db/users/parents/${parentName}/${paymentSession}_${paymentTerm}_receipts.json`));

            fileContent[fileContent.length] = { studentName: children[i].studentName, payment: '', paymentSession, paymentTerm, paymentMade: 0 }
            fs.writeFileSync(`./db/users/parents/${parentName}/${paymentSession}_${paymentTerm}_receipts.json`, JSON.stringify(fileContent, null, '\t'));
        }
    }
    
    fs.readFile(`./db/users/parents/${parentName}/${paymentSession}_${paymentTerm}_receipts.json`, (err, content) => {
        if (err) {
            throw new Error('Could not read the children.json file.');
        }

        const children = JSON.parse(content);
        const [currentChild] = children.filter(child => child.studentName === studentName);

        if (!currentChild) {
            const [child] = JSON.parse(fs.readFileSync(`./db/users/parents/${parentName}/children.json`)).filter(child => child.studentName === studentName);
            
            if (!child) {
                res.send(JSON.stringify({ done: false }));
                return;
            }

            children[children.length] = { studentName: child.studentName, payment: '', paymentSession, paymentTerm, paymentMade: 0 };
        }

        for (var i = 0; i < children.length; i++) {
            if (children[i].studentName === studentName && children[i].paymentSession === paymentSession && children[i].paymentTerm === paymentTerm) {
                children[i].payment = paymentStatus;
                children[i].paymentMade += paymentAmount;
            }
        }

        fs.writeFileSync(`./db/users/parents/${parentName}/${paymentSession}_${paymentTerm}_receipts.json`, JSON.stringify(children, null, '\t'));
        submitTransaction(paymentAmount, paymentSession, paymentTerm, date, purpose, paymentMode, res, parentName, studentName);
    });
}

function submitTransaction(amount, session, term, date, purpose, mode, res, parentName, studentName) {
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

        records[records.length] = { amount, session, term, mode, date, purpose, parentName, studentName };
        fs.writeFile(`./db/finance/${session}/${term}/records.json`, JSON.stringify(records, null, '\t'), (err) => {
            if (err) {
                throw new Error('Could not write the records.json file');
            }
    
            res.send(JSON.stringify({ done: true }));
        });
    });
}

module.exports = { makeSchoolFeesPayment }